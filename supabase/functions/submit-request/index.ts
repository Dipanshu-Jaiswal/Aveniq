import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';

interface RequestPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  projectType?: unknown;
  description?: unknown;
  website?: unknown; // honeypot
  turnstileToken?: unknown;
}

const ALLOWED_PROJECT_TYPES = new Set([
  'Web app development',
  'Mobile app development',
  'AI solutions',
  'Automation',
  'Website',
  'Maintenance and support',
  'Not sure yet',
]);

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const memoryRateMap = new Map<string, number[]>();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d()\s-]{7,25}$/;

function getCorsHeaders(): Record<string, string> {
  const allowedOrigin = Deno.env.get('ALLOWED_ORIGIN') || '*';
  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  };
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...getCorsHeaders(),
      'Content-Type': 'application/json',
    },
  });
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getClientIp(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers.get('cf-connecting-ip') || req.headers.get('x-real-ip') || 'unknown';
}

function isMemoryRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (memoryRateMap.get(ip) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    memoryRateMap.set(ip, recent);
    return true;
  }
  recent.push(now);
  memoryRateMap.set(ip, recent);
  return false;
}

async function verifyTurnstile(
  token: string,
  secret: string,
  ip: string
): Promise<boolean> {
  const formData = new URLSearchParams();
  formData.set('secret', secret);
  formData.set('response', token);
  if (ip !== 'unknown') {
    formData.set('remoteip', ip);
  }

  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: formData.toString(),
  });

  if (!res.ok) {
    console.error('Turnstile verification HTTP error:', res.status);
    return false;
  }

  const data = (await res.json()) as { success?: boolean; 'error-codes'?: string[] };
  if (!data.success) {
    console.error('Turnstile verification failed:', data['error-codes']);
  }
  return Boolean(data.success);
}

async function sendResendEmail(params: {
  apiKey: string;
  from: string;
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<boolean> {
  const payload: Record<string, unknown> = {
    from: params.from,
    to: [params.to],
    subject: params.subject,
    html: params.html,
  };
  if (params.replyTo) {
    payload.reply_to = params.replyTo;
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => 'unknown');
    console.error('Resend email error:', res.status, errText);
    return false;
  }
  return true;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: getCorsHeaders() });
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed.' }, 405);
  }

  let body: RequestPayload;
  try {
    body = (await req.json()) as RequestPayload;
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
  }

  // Honeypot: silently accept bot submissions without storing or emailing.
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return jsonResponse({ ok: true });
  }

  const ip = getClientIp(req);
  if (isMemoryRateLimited(ip)) {
    return jsonResponse({ error: 'Too many requests. Please wait a few minutes and try again.' }, 429);
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const projectType = typeof body.projectType === 'string' ? body.projectType.trim() : '';
  const description = typeof body.description === 'string' ? body.description.trim() : '';
  const turnstileToken = typeof body.turnstileToken === 'string' ? body.turnstileToken.trim() : '';

  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 100) {
    errors.name = 'Name must be between 2 and 100 characters.';
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = 'Please provide a valid email address.';
  }
  if (!PHONE_REGEX.test(phone)) {
    errors.phone = 'Please provide a valid contact number.';
  }
  if (!ALLOWED_PROJECT_TYPES.has(projectType)) {
    errors.projectType = 'Please select a valid project type.';
  }
  if (description.length < 10 || description.length > 4000) {
    errors.description = 'Project description must be between 10 and 4000 characters.';
  }
  if (!turnstileToken) {
    errors.turnstile = 'Please complete the CAPTCHA verification.';
  }

  if (Object.keys(errors).length > 0) {
    return jsonResponse({ error: 'Please check the form fields.', errors }, 400);
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceKey =
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || Deno.env.get('SUPABASE_SECRET_KEY');
  const resendApiKey = Deno.env.get('RESEND_API_KEY');
  const ownerEmail = Deno.env.get('OWNER_EMAIL');
  const fromEmail = Deno.env.get('FROM_EMAIL');
  const turnstileSecret = Deno.env.get('TURNSTILE_SECRET_KEY');

  if (!supabaseUrl || !serviceKey) {
    console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY / SUPABASE_SECRET_KEY.');
    return jsonResponse({ error: 'Server configuration error.' }, 500);
  }

  if (!turnstileSecret) {
    console.error('Missing TURNSTILE_SECRET_KEY.');
    return jsonResponse({ error: 'CAPTCHA is not configured on the server.' }, 500);
  }

  const captchaValid = await verifyTurnstile(turnstileToken, turnstileSecret, ip);
  if (!captchaValid) {
    return jsonResponse({ error: 'CAPTCHA verification failed. Please try again.' }, 400);
  }

  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // Persistent DB rate limit check (survives serverless cold starts).
  if (ip !== 'unknown') {
    const windowStart = new Date(Date.now() - RATE_LIMIT_WINDOW_MS).toISOString();
    const { count, error: countError } = await supabase
      .from('project_requests')
      .select('id', { count: 'exact', head: true })
      .eq('ip_address', ip)
      .gte('created_at', windowStart);

    if (countError) {
      console.error('Rate limit query failed:', countError);
    } else if ((count ?? 0) >= RATE_LIMIT_MAX_REQUESTS) {
      return jsonResponse(
        { error: 'Too many requests. Please wait a few minutes and try again.' },
        429
      );
    }
  }

  const userAgent = req.headers.get('user-agent')?.slice(0, 500) ?? null;

  const { data: inserted, error: insertError } = await supabase
    .from('project_requests')
    .insert({
      name,
      email,
      phone,
      project_type: projectType,
      description,
      ip_address: ip === 'unknown' ? null : ip,
      user_agent: userAgent,
    })
    .select('id')
    .single();

  if (insertError) {
    console.error('Database insert failed:', insertError);
    return jsonResponse({ error: 'Could not save your request. Please try again.' }, 500);
  }

  // Send emails with Resend. If email sending fails, keep the saved request and log the error.
  let emailWarning = false;

  if (!resendApiKey || !ownerEmail || !fromEmail) {
    console.error('Missing Resend secrets (RESEND_API_KEY, OWNER_EMAIL, or FROM_EMAIL).');
    emailWarning = true;
  } else {
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safeProjectType = escapeHtml(projectType);
    const safeDescription = escapeHtml(description).replaceAll('\n', '<br />');

    const clientHtml = `
      <div style="font-family: Arial, sans-serif; color: #0f2a2e; line-height: 1.6; max-width: 600px;">
        <h2 style="color: #173d32;">Thanks for contacting Aveniq, ${safeName}.</h2>
        <p>We received your project request and will review it shortly.</p>
        <div style="background: #f5eedf; padding: 16px; border-radius: 10px; border: 1px solid #d9ccb4;">
          <p style="margin: 0 0 8px;"><strong>Project type:</strong> ${safeProjectType}</p>
          <p style="margin: 0 0 8px;"><strong>Contact number:</strong> ${safePhone}</p>
          <p style="margin: 0;"><strong>Project description:</strong><br />${safeDescription}</p>
        </div>
        <p style="margin-top: 16px; font-size: 13px; color: #475b5f;">If you need to add anything, just reply to this email.</p>
      </div>
    `;

    const ownerHtml = `
      <div style="font-family: Arial, sans-serif; color: #0f2a2e; line-height: 1.6; max-width: 600px;">
        <h2 style="color: #173d32;">New Project Request — Aveniq</h2>
        <p><strong>Reference ID:</strong> ${escapeHtml(String(inserted.id))}</p>
        <div style="background: #f5eedf; padding: 16px; border-radius: 10px; border: 1px solid #d9ccb4;">
          <p style="margin: 0 0 8px;"><strong>Name:</strong> ${safeName}</p>
          <p style="margin: 0 0 8px;"><strong>Email:</strong> ${safeEmail}</p>
          <p style="margin: 0 0 8px;"><strong>Contact number:</strong> ${safePhone}</p>
          <p style="margin: 0 0 8px;"><strong>Project type:</strong> ${safeProjectType}</p>
          <p style="margin: 0;"><strong>Project description:</strong><br />${safeDescription}</p>
        </div>
      </div>
    `;

    const [clientSent, ownerSent] = await Promise.all([
      sendResendEmail({
        apiKey: resendApiKey,
        from: fromEmail,
        to: email,
        subject: 'We received your project request — Aveniq',
        html: clientHtml,
        replyTo: ownerEmail,
      }),
      sendResendEmail({
        apiKey: resendApiKey,
        from: fromEmail,
        to: ownerEmail,
        subject: `New project request from ${name}`,
        html: ownerHtml,
        replyTo: email,
      }),
    ]);

    if (!clientSent || !ownerSent) {
      emailWarning = true;
      console.error('One or more notification emails failed for request:', inserted.id, {
        clientSent,
        ownerSent,
      });
    }
  }

  return jsonResponse({
    ok: true,
    id: inserted.id,
    emailWarning,
  });
});
