import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import Reveal from '../common/Reveal';
import CustomSelect from '../common/CustomSelect';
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
  fax_ext_hp: string; // honeypot (renamed to avoid browser/password-manager autofill)
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  description?: string;
}

const initialValues: FormValues = {
  name: '',
  email: '',
  phone: '',
  projectType: '',
  description: '',
  fax_ext_hp: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d()\s-]{7,25}$/;

const delay = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

const inputClasses =
  'h-[46px] w-full rounded-[10px] border border-ink/24 bg-surface-input px-3.5 py-2.5 text-[0.94rem] text-ink transition-[border-color,box-shadow] duration-200 ease-out focus:border-teal focus:shadow-[0_0_0_3px_rgba(15,107,102,0.2)] focus:outline-none disabled:opacity-60 motion-reduce:transition-none';

const textareaClasses =
  'min-h-[112px] w-full resize-y rounded-[10px] border border-ink/24 bg-surface-input px-3.5 py-[11px] text-[0.94rem] text-ink transition-[border-color,box-shadow] duration-200 ease-out focus:border-teal focus:shadow-[0_0_0_3px_rgba(15,107,102,0.2)] focus:outline-none disabled:opacity-60 motion-reduce:transition-none';

export default function ContactSection({ headingLevel = 'h2' }: ContactSectionProps) {
  const Heading = headingLevel;
  const submittingRef = useRef(false);
  const [searchParams] = useSearchParams();

  const [values, setValues] = useState<FormValues>(initialValues);
  const [submittedName, setSubmittedName] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Preselect project type when arriving from a service ledger link
  useEffect(() => {
    const requestedType = searchParams.get('projectType');
    if (requestedType && projectTypes.includes(requestedType)) {
      setValues((prev) => ({ ...prev, projectType: requestedType }));
      setErrors((prev) => ({ ...prev, projectType: undefined }));
    }
  }, [searchParams]);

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
      nextErrors.projectType = 'Please select a project type';
    }
    if (description.length < 10) {
      nextErrors.description = 'Add a short project summary (10+ chars).';
    } else if (description.length > 4000) {
      nextErrors.description = 'Keep description under 4000 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log('[ContactForm] Submit triggered', {
      status,
      isLocked: submittingRef.current,
      name: values.name,
      email: values.email,
      phone: values.phone,
      projectType: values.projectType,
      descriptionLen: values.description.length,
    });

    if (submittingRef.current) {
      console.warn('[ContactForm] Submit blocked: already submitting (submittingRef is true).');
      return;
    }

    setSubmitError(null);
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      console.log('[ContactForm] Validation failed:', validationErrors);
      return;
    }
    console.log('[ContactForm] Validation passed.');

    // Honeypot: reject silently but log clearly for debugging
    if (values.fax_ext_hp.trim().length > 0) {
      console.warn(
        '[ContactForm] Submit blocked by honeypot field (fax_ext_hp):',
        values.fax_ext_hp
      );
      setSubmittedName(values.name.trim());
      setValues(initialValues);
      setStatus('success');
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      console.error('[ContactForm] Supabase client missing. Check VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in .env (and restart dev server).');
      setStatus('error');
      setSubmitError('Form is not configured yet. Please check your .env settings.');
      return;
    }

    submittingRef.current = true;
    setStatus('submitting');

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      project_type: values.projectType,
      description: values.description.trim(),
    };

    try {
      // Save to Supabase (do not chain .select())
      console.log('[ContactForm] Inserting into Supabase project_requests...', payload);
      const { error: dbError } = await supabase.from('project_requests').insert(payload);
      if (dbError) {
        console.error('[ContactForm] Supabase insert error:', dbError);
        setStatus('error');
        setSubmitError('Could not save your request. Please try again.');
        return;
      }
      console.log('[ContactForm] Supabase insert succeeded.');

      // Send emails via EmailJS (keep saved request even if email fails)
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
      const ownerTemplateId = import.meta.env.VITE_EMAILJS_OWNER_TEMPLATE_ID as string | undefined;
      const clientTemplateId = import.meta.env.VITE_EMAILJS_CLIENT_TEMPLATE_ID as
        | string
        | undefined;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

      console.log('[ContactForm] EmailJS env check:', {
        hasServiceId: Boolean(serviceId),
        hasOwnerTemplateId: Boolean(ownerTemplateId),
        hasClientTemplateId: Boolean(clientTemplateId),
        hasPublicKey: Boolean(publicKey),
      });

      if (serviceId && ownerTemplateId && clientTemplateId && publicKey) {
        try {
          console.log('[ContactForm] Sending owner email via EmailJS...');
          const ownerRes = await emailjs.send(serviceId, ownerTemplateId, payload, { publicKey });
          console.log('[ContactForm] Owner email sent:', ownerRes);
        } catch (err) {
          console.error('[ContactForm] Owner email failed:', err);
        }

        console.log('[ContactForm] Waiting 1.1s before sending client email...');
        await delay(1100);

        try {
          console.log('[ContactForm] Sending client confirmation email via EmailJS...');
          const clientRes = await emailjs.send(serviceId, clientTemplateId, payload, { publicKey });
          console.log('[ContactForm] Client email sent:', clientRes);
        } catch (err) {
          console.error('[ContactForm] Client confirmation email failed:', err);
        }
      } else {
        console.error('[ContactForm] Missing one or more EmailJS environment variables.');
      }

      console.log('[ContactForm] Done — showing success state.');
      setSubmittedName(payload.name);
      setValues(initialValues);
      setErrors({});
      setStatus('success');
    } catch (err) {
      console.error('[ContactForm] Unexpected form error:', err);
      setStatus('error');
      setSubmitError('Something went wrong. Please try again.');
    } finally {
      submittingRef.current = false;
    }
  };

  const isSubmitting = status === 'submitting';

  return (
    <section id="contact" className="pb-10 pt-[clamp(56px,8vw,96px)]" aria-labelledby="contact-heading">
      <div className="site-container">
        <Reveal>
          <div className="contact-surface grid grid-cols-1 gap-[clamp(24px,5vw,48px)] rounded-[32px] border border-beige/20 p-[clamp(28px,5vw,56px)] text-sand shadow-soft min-[981px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="grid content-start gap-[18px]">
              <span className="eyebrow-pill eyebrow-pill-dark inline-flex w-fit items-center gap-2 rounded-full border border-beige/30 bg-ink/45 px-3 py-1.5 font-mono text-[0.78rem] font-medium uppercase tracking-[0.08em] text-beige">
                Start a conversation
              </span>
              <Heading id="contact-heading">Tell us what you want to build or maintain.</Heading>
              <p className="text-sand/78">
                Share your contact details and a short note about your app, website, or idea. We
                will review your request and follow up with clear next steps.
              </p>

              <div className="mt-2 grid gap-3 border-t border-sand/18 pt-[18px]">
                <div className="grid gap-0.5">
                  <span className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-beige">
                    Email
                  </span>
                  <a
                    className="text-[0.96rem] text-sand hover:text-beige"
                    href={`mailto:${brand.email}`}
                  >
                    {brand.email}
                  </a>
                </div>
                <div className="grid gap-0.5">
                  <span className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-beige">
                    Location
                  </span>
                  <span className="text-[0.96rem] text-sand">{brand.location}</span>
                </div>
                <div className="grid gap-0.5">
                  <span className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-beige">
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
                  className="grid gap-3 rounded-[14px] border border-teal/35 bg-teal/10 p-[18px]"
                  role="status"
                >
                  <h3>Request received</h3>
                  <p className="text-ink/72">
                    Thanks, {submittedName}. We received your project request and will get back to
                    you soon.
                  </p>
                  <div className="mt-1 flex flex-wrap gap-3">
                    <button
                      type="button"
                      className="group inline-flex cursor-pointer rounded-full border-0 bg-transparent p-0"
                      onClick={() => {
                        setValues(initialValues);
                        setErrors({});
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
                  {/* Honeypot field — non-standard name to prevent browser/password-manager autofill */}
                  <div
                    className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden"
                    aria-hidden="true"
                  >
                    <label htmlFor="contact-fax-ext-hp">Leave empty</label>
                    <input
                      id="contact-fax-ext-hp"
                      name="fax_ext_hp"
                      type="text"
                      tabIndex={-1}
                      autoComplete="new-password"
                      data-lpignore="true"
                      data-1p-ignore="true"
                      value={values.fax_ext_hp}
                      onChange={(e) => setValues({ ...values, fax_ext_hp: e.target.value })}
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
                        <span
                          id="contact-name-error"
                          className="text-[0.78rem] font-medium leading-snug text-error"
                        >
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
                        <span
                          id="contact-email-error"
                          className="text-[0.78rem] font-medium leading-snug text-error"
                        >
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
                        <span
                          id="contact-phone-error"
                          className="text-[0.78rem] font-medium leading-snug text-error"
                        >
                          {errors.phone}
                        </span>
                      ) : null}
                    </div>

                    <div className="grid content-start gap-1.5">
                      <label
                        id="contact-project-type-label"
                        htmlFor="contact-project-type"
                        className="text-[0.86rem] font-semibold text-ink"
                      >
                        Project type
                      </label>
                      <CustomSelect
                        id="contact-project-type"
                        name="projectType"
                        labelId="contact-project-type-label"
                        options={projectTypes}
                        value={values.projectType}
                        placeholder="Select project type"
                        disabled={isSubmitting}
                        required
                        invalid={Boolean(errors.projectType)}
                        describedBy={
                          errors.projectType ? 'contact-project-type-error' : undefined
                        }
                        onChange={(nextValue) => {
                          setValues({ ...values, projectType: nextValue });
                          if (errors.projectType) {
                            setErrors((prev) => ({ ...prev, projectType: undefined }));
                          }
                        }}
                      />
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

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative z-10 inline-flex w-full cursor-pointer rounded-full border-0 bg-transparent p-0 disabled:cursor-not-allowed"
                  >
                    <span className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-deep-green px-6 py-[13px] text-[0.95rem] font-semibold text-sand transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:bg-ink group-disabled:translate-y-0 group-disabled:opacity-70 motion-reduce:transition-none">
                      {isSubmitting ? 'Sending...' : primaryCtaLabel}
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
