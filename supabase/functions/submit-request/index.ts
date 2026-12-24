import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';
import nodemailer from 'npm:nodemailer@6.9.16';

interface RequestPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  projectType?: unknown;
  description?: unknown;
  website?: unknown; // honeypot
}

const OWNER_EMAIL = 'dipanshu0807@gmail.com';
const EMAIL_COOLDOWN_MS = 5 * 60 * 1000; // 1 request per email every 5 minutes

const ALLOWED_PROJECT_TYPES = new Set([
  'Web app development',
  'Mobile app development',
  'AI solutions',
  'Automation',
  'Website',
  'Maintenance and support',
  'Not sure yet',
]);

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

function getSecretKey(): string | null {
  const raw = Deno.env.get('SUPABASE_SECRET_KEYS') || Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!raw) return null;

  const trimmed = raw.trim();
  if (trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed) as unknown;
      if (Array.isArray(parsed) && typeof parsed[0] === 'string' && parsed[0].trim()) {
        return parsed[0].trim();
      }
    } catch {
      // Fall through to plain / comma-separated handling.
    }
  }

  return trimmed.split(',')[0].trim() || null;
}

function getClientIp(req: Request): string | null {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim() || null;
  return req.headers.get('cf-connecting-ip') || req.headers.get('x-real-ip') || null;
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

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const projectType = typeof body.projectType === 'string' ? body.projectType.trim() : '';
  const description = typeof body.description === 'string' ? body.description.trim() : '';

  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 100) {
    errors.name = 'Enter your name (2–100 chars).';
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = 'Enter a valid email address.';
  }
  if (!PHONE_REGEX.test(phone)) {
    errors.phone = 'Enter a valid phone number.';
  }
  if (!ALLOWED_PROJECT_TYPES.has(projectType)) {
    errors.projectType = 'Select a valid project type.';
  }
  if (description.length < 10 || description.length > 4000) {
    errors.description = 'Add a short project summary (10–4000 chars).';
  }

  if (Object.keys(errors).length > 0) {
    return jsonResponse({ error: 'Please check the form fields.', errors }, 400);
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const secretKey = getSecretKey();
  const gmailAppPassword = Deno.env.get('GMAIL_APP_PASSWORD');

  if (!supabaseUrl || !secretKey) {
    console.error('Missing SUPABASE_URL or SUPABASE_SECRET_KEYS.');
    return jsonResponse({ error: 'Server configuration error.' }, 500);
  }

  const supabase = createClient(supabaseUrl, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // Rate limit: 1 request per email every 5 minutes
  const windowStart = new Date(Date.now() - EMAIL_COOLDOWN_MS).toISOString();
  const { count, error: countError } = await supabase
    .from('project_requests')
    .select('id', { count: 'exact', head: true })
    .eq('email', email)
    .gte('created_at', windowStart);

  if (countError) {
    console.error('Rate limit check failed:', countError);
  } else if ((count ?? 0) > 0) {
    return jsonResponse(
      { error: 'Please wait 5 minutes before submitting another request with this email.' },
      429
    );
  }

  const ipAddress = getClientIp(req);
  const userAgent = req.headers.get('user-agent')?.slice(0, 500) ?? null;

  const { data: inserted, error: insertError } = await supabase
    .from('project_requests')
    .insert({
      name,
      email,
      phone,
      project_type: projectType,
      description,
      ip_address: ipAddress,
      user_agent: userAgent,
    })
    .select('id')
    .single();

  if (insertError) {
    console.error('Database insert failed:', insertError);
    return jsonResponse({ error: 'Could not save your request. Please try again.' }, 500);
  }

  // Send two emails via Gmail SMTP (Nodemailer). Keep saved row if emailing fails.
  let emailWarning = false;

  if (!gmailAppPassword) {
    console.error('Missing GMAIL_APP_PASSWORD secret.');
    emailWarning = true;
  } else {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: OWNER_EMAIL,
        pass: gmailAppPassword,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safeProjectType = escapeHtml(projectType);
    const safeDescription = escapeHtml(description).replaceAll('\n', '<br />');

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

    const clientHtml = `
      <div style="font-family: Arial, sans-serif; color: #0f2a2e; line-height: 1.6; max-width: 600px;">
        <h2 style="color: #173d32;">Thanks for contacting Aveniq, ${safeName}.</h2>
        <p>We received your project request and will review it and get back to you soon.</p>
        <div style="background: #f5eedf; padding: 16px; border-radius: 10px; border: 1px solid #d9ccb4;">
          <p style="margin: 0 0 8px;"><strong>Project type:</strong> ${safeProjectType}</p>
          <p style="margin: 0;"><strong>Contact number:</strong> ${safePhone}</p>
        </div>
        <p style="margin-top: 16px; font-size: 13px; color: #475b5f;">If you have anything to add, simply reply to this email.</p>
      </div>
    `;

    try {
      await transporter.sendMail({
        from: `Aveniq <${OWNER_EMAIL}>`,
        to: OWNER_EMAIL,
        replyTo: email,
        subject: `New project request from ${name} (${projectType})`,
        html: ownerHtml,
      });
    } catch (err) {
      emailWarning = true;
      console.error('Failed to send owner notification email for request:', inserted.id, err);
    }

    try {
      await transporter.sendMail({
        from: `Aveniq <${OWNER_EMAIL}>`,
        to: email,
        replyTo: OWNER_EMAIL,
        subject: 'We received your project request — Aveniq',
        html: clientHtml,
      });
    } catch (err) {
      emailWarning = true;
      console.error('Failed to send client confirmation email for request:', inserted.id, err);
    }
  }

  return jsonResponse({
    ok: true,
    id: inserted.id,
    emailWarning,
  });
});
