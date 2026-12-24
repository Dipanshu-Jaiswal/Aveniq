import { useState, type FormEvent } from 'react';
import Reveal from '../common/Reveal';
import TurnstileWidget from '../common/TurnstileWidget';
import { getSupabaseClient } from '../../lib/supabase';
import { brand, primaryCtaLabel, projectTypes } from '../../constants/content';

interface ContactSectionProps {
  headingLevel?: 'h1' | 'h2';
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  description: string;
  website: string; // honeypot
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  description?: string;
  turnstile?: string;
}

interface SubmitResponse {
  ok?: boolean;
  id?: string;
  error?: string;
  errors?: FormErrors;
  emailWarning?: boolean;
}

const initialValues: FormValues = {
  name: '',
  email: '',
  phone: '',
  projectType: '',
  description: '',
  website: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d()\s-]{7,25}$/;

const inputClasses =
  'h-[46px] w-full rounded-[10px] border border-ink/24 bg-surface-input px-3.5 py-2.5 text-[0.94rem] text-ink transition-[border-color,box-shadow] duration-200 ease-out focus:border-deep-green focus:shadow-[0_0_0_3px_rgba(198,243,107,0.45)] focus:outline-none disabled:opacity-60 motion-reduce:transition-none';

const textareaClasses =
  'min-h-[112px] w-full resize-y rounded-[10px] border border-ink/24 bg-surface-input px-3.5 py-[11px] text-[0.94rem] text-ink transition-[border-color,box-shadow] duration-200 ease-out focus:border-deep-green focus:shadow-[0_0_0_3px_rgba(198,243,107,0.45)] focus:outline-none disabled:opacity-60 motion-reduce:transition-none';

export default function ContactSection({ headingLevel = 'h2' }: ContactSectionProps) {
  const Heading = headingLevel;
  const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined;

  const [values, setValues] = useState<FormValues>(initialValues);
  const [submittedName, setSubmittedName] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [emailWarning, setEmailWarning] = useState(false);

  const validate = (next: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const name = next.name.trim();
    const email = next.email.trim();
    const phone = next.phone.trim();
    const description = next.description.trim();

    if (name.length < 2 || name.length > 100) {
      nextErrors.name = 'Enter your name (2–100 chars).';
    }
    if (!email) {
      nextErrors.email = 'Enter your email address.';
    } else if (!EMAIL_REGEX.test(email) || email.length > 160) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!phone) {
      nextErrors.phone = 'Enter your contact number.';
    } else if (!PHONE_REGEX.test(phone)) {
      nextErrors.phone = 'Enter a valid phone number.';
    }
    if (!projectTypes.includes(next.projectType)) {
      nextErrors.projectType = 'Select a project type.';
    }
    if (description.length < 10) {
      nextErrors.description = 'Add a short project summary (10+ chars).';
    } else if (description.length > 4000) {
      nextErrors.description = 'Keep description under 4000 characters.';
    }
    if (turnstileSiteKey && !turnstileToken) {
      nextErrors.turnstile = 'Please complete the CAPTCHA verification.';
    }
    return nextErrors;
  };

  const resetCaptcha = () => {
    setTurnstileToken('');
    setTurnstileResetKey((prev) => prev + 1);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase || !turnstileSiteKey) {
      setStatus('error');
      setSubmitError(
        'Contact form is not connected yet. Add VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY, and VITE_TURNSTILE_SITE_KEY in .env.'
      );
      return;
    }

    setStatus('submitting');

    try {
      const { data, error } = await supabase.functions.invoke<SubmitResponse>('submit-request', {
        body: {
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          projectType: values.projectType,
          description: values.description.trim(),
          website: values.website,
          turnstileToken,
        },
      });

      if (error) {
        let message = 'Something went wrong while sending your request. Please try again.';
        if ('context' in error && error.context instanceof Response) {
          const payload = (await error.context.json().catch(() => null)) as SubmitResponse | null;
          if (payload?.errors) {
            setErrors(payload.errors);
          }
          if (payload?.error) {
            message = payload.error;
          }
        }
        setStatus('error');
        setSubmitError(message);
        resetCaptcha();
        return;
      }

      if (!data?.ok) {
        if (data?.errors) {
          setErrors(data.errors);
        }
        setStatus('error');
        setSubmitError(data?.error ?? 'Could not submit your request. Please try again.');
        resetCaptcha();
        return;
      }

      setSubmittedName(values.name.trim());
      setValues(initialValues);
      setErrors({});
      setEmailWarning(Boolean(data.emailWarning));
      setStatus('success');
      resetCaptcha();
    } catch {
      setStatus('error');
      setSubmitError('Network error while sending your request. Please try again.');
      resetCaptcha();
    }
  };

  const isSubmitting = status === 'submitting';

  return (
    <section id="contact" className="py-[clamp(56px,8vw,96px)]" aria-labelledby="contact-heading">
      <div className="site-container">
        <Reveal>
          <div className="contact-surface grid grid-cols-1 gap-[clamp(24px,5vw,48px)] rounded-[32px] border border-lime/20 p-[clamp(28px,5vw,56px)] text-sand shadow-soft min-[981px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="grid content-start gap-[18px]">
              <span className="eyebrow-pill eyebrow-pill-dark inline-flex w-fit items-center gap-2 rounded-full border border-lime/30 bg-ink/45 px-3 py-1.5 font-mono text-[0.78rem] font-medium uppercase tracking-[0.08em] text-lime">
                Start a conversation
              </span>
              <Heading id="contact-heading">Tell us what you want to build or maintain.</Heading>
              <p className="text-sand/78">
                Share your contact details and a short note about your app, website, or idea. We
                save your request securely and follow up with clear next steps.
              </p>

              <div className="mt-2 grid gap-3 border-t border-sand/18 pt-[18px]">
                <div className="grid gap-0.5">
                  <span className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-lime">
                    Email (placeholder)
                  </span>
                  <a
                    className="text-[0.96rem] text-sand hover:text-lime"
                    href={`mailto:${brand.email}`}
                  >
                    {brand.email}
                  </a>
                </div>
                <div className="grid gap-0.5">
                  <span className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-lime">
                    Location
                  </span>
                  <span className="text-[0.96rem] text-sand">{brand.location}</span>
                </div>
                <div className="grid gap-0.5">
                  <span className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-lime">
                    Availability
                  </span>
                  <span className="text-[0.96rem] text-sand">{brand.availability}</span>
                </div>
              </div>
            </div>

            <form
              className="grid gap-4 rounded-[20px] bg-sand p-[clamp(22px,3.5vw,34px)] text-ink"
              onSubmit={handleSubmit}
              noValidate
            >
              {status === 'success' ? (
                <div
                  className="grid gap-3 rounded-[14px] border border-deep-green bg-lime/24 p-[18px]"
                  role="status"
                >
                  <h3>Request received</h3>
                  <p className="text-ink/72">
                    Thanks, {submittedName}. Your project request has been saved and our team will
                    get back to you soon.
                    {emailWarning
                      ? ' (Your request is safely stored; email confirmation is temporarily delayed.)'
                      : ' A confirmation email has been sent to your inbox.'}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-3">
                    <button
                      type="button"
                      className="group inline-flex cursor-pointer rounded-full border-0 bg-transparent p-0"
                      onClick={() => {
                        setValues(initialValues);
                        setErrors({});
                        setEmailWarning(false);
                        setStatus('idle');
                      }}
                    >
                      <span className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-deep-green px-[18px] py-[9px] text-[0.88rem] font-semibold text-sand transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:bg-ink motion-reduce:transition-none">
                        Send another request
                      </span>
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Honeypot field — hidden from humans and screen readers */}
                  <div
                    className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden"
                    aria-hidden="true"
                  >
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.website}
                      onChange={(e) => setValues({ ...values, website: e.target.value })}
                    />
                  </div>

                  {status === 'error' && submitError ? (
                    <div
                      role="alert"
                      className="rounded-[12px] border border-error/40 bg-error/8 px-4 py-3 text-[0.88rem] font-medium text-error"
                    >
                      {submitError}
                    </div>
                  ) : null}

                  <div className="grid grid-cols-1 items-start gap-3.5 min-[721px]:grid-cols-2">
                    <div className="grid content-start gap-1.5">
                      <label htmlFor="contact-name" className="text-[0.86rem] font-semibold text-ink">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        className={inputClasses}
                        disabled={isSubmitting}
                        value={values.name}
                        onChange={(e) => {
                          setValues({ ...values, name: e.target.value });
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        required
                      />
                      {errors.name ? (
                        <span id="contact-name-error" className="text-[0.78rem] font-medium leading-snug text-error">
                          {errors.name}
                        </span>
                      ) : null}
                    </div>

                    <div className="grid content-start gap-1.5">
                      <label htmlFor="contact-email" className="text-[0.86rem] font-semibold text-ink">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        className={inputClasses}
                        disabled={isSubmitting}
                        value={values.email}
                        onChange={(e) => {
                          setValues({ ...values, email: e.target.value });
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        required
                      />
                      {errors.email ? (
                        <span id="contact-email-error" className="text-[0.78rem] font-medium leading-snug text-error">
                          {errors.email}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 items-start gap-3.5 min-[721px]:grid-cols-2">
                    <div className="grid content-start gap-1.5">
                      <label htmlFor="contact-phone" className="text-[0.86rem] font-semibold text-ink">
                        Contact number
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        className={inputClasses}
                        disabled={isSubmitting}
                        value={values.phone}
                        onChange={(e) => {
                          setValues({ ...values, phone: e.target.value });
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                        required
                      />
                      {errors.phone ? (
                        <span id="contact-phone-error" className="text-[0.78rem] font-medium leading-snug text-error">
                          {errors.phone}
                        </span>
                      ) : null}
                    </div>

                    <div className="grid content-start gap-1.5">
                      <label
                        htmlFor="contact-project-type"
                        className="text-[0.86rem] font-semibold text-ink"
                      >
                        Project type
                      </label>
                      <select
                        id="contact-project-type"
                        name="projectType"
                        className={inputClasses}
                        disabled={isSubmitting}
                        value={values.projectType}
                        onChange={(e) => {
                          setValues({ ...values, projectType: e.target.value });
                          if (errors.projectType) {
                            setErrors((prev) => ({ ...prev, projectType: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.projectType)}
                        aria-describedby={
                          errors.projectType ? 'contact-project-type-error' : undefined
                        }
                        required
                      >
                        <option value="" disabled>
                          Select project type
                        </option>
                        {projectTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.projectType ? (
                        <span
                          id="contact-project-type-error"
                          className="text-[0.78rem] font-medium leading-snug text-error"
                        >
                          {errors.projectType}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid content-start gap-1.5">
                    <label
                      htmlFor="contact-description"
                      className="text-[0.86rem] font-semibold text-ink"
                    >
                      Project description
                    </label>
                    <textarea
                      id="contact-description"
                      name="description"
                      rows={4}
                      placeholder="Briefly describe what you want to build, your goals, or timeline..."
                      className={textareaClasses}
                      disabled={isSubmitting}
                      value={values.description}
                      onChange={(e) => {
                        setValues({ ...values, description: e.target.value });
                        if (errors.description) {
                          setErrors((prev) => ({ ...prev, description: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={
                        errors.description ? 'contact-description-error' : undefined
                      }
                      required
                    />
                    {errors.description ? (
                      <span
                        id="contact-description-error"
                        className="text-[0.78rem] font-medium leading-snug text-error"
                      >
                        {errors.description}
                      </span>
                    ) : null}
                  </div>

                  <div className="grid gap-1.5">
                    <TurnstileWidget
                      siteKey={turnstileSiteKey}
                      resetKey={turnstileResetKey}
                      onVerify={(token) => {
                        setTurnstileToken(token);
                        setErrors((prev) => ({ ...prev, turnstile: undefined }));
                      }}
                      onExpire={() => setTurnstileToken('')}
                      onError={() => {
                        setTurnstileToken('');
                        setErrors((prev) => ({
                          ...prev,
                          turnstile: 'CAPTCHA failed to load. Please refresh and try again.',
                        }));
                      }}
                    />
                    {errors.turnstile ? (
                      <span className="text-[0.78rem] font-medium text-error">
                        {errors.turnstile}
                      </span>
                    ) : null}
                    {!turnstileSiteKey ? (
                      <p className="font-mono text-[0.72rem] text-ink/52">
                        Configure VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY, and
                        VITE_TURNSTILE_SITE_KEY in .env to enable live submissions.
                      </p>
                    ) : null}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group inline-flex w-full cursor-pointer rounded-full border-0 bg-transparent p-0 disabled:cursor-not-allowed"
                  >
                    <span className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-deep-green px-6 py-[13px] text-[0.95rem] font-semibold text-sand transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:bg-ink group-disabled:translate-y-0 group-disabled:opacity-70 motion-reduce:transition-none">
                      {isSubmitting ? 'Sending request...' : primaryCtaLabel}
                    </span>
                  </button>
                </>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
