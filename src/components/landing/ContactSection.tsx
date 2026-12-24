import { useState, type FormEvent } from 'react';
import Reveal from '../common/Reveal';
import { brand, projectTypes } from '../../constants/content';

interface FormValues {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const initialValues: FormValues = {
  name: '',
  email: '',
  projectType: projectTypes[0],
  message: '',
};

export default function ContactSection() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (next: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!next.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!next.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (next.message.trim().length < 10) {
      nextErrors.message = 'Please share a short summary (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitted(true);
  };

  const mailtoHref = `mailto:${brand.email}?subject=${encodeURIComponent(
    `Project enquiry: ${values.projectType}`
  )}&body=${encodeURIComponent(
    `Name: ${values.name}\nEmail: ${values.email}\nProject type: ${values.projectType}\n\n${values.message}`
  )}`;

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <Reveal>
          <div className="contact-grid">
            <div className="contact-info">
              <span className="eyebrow eyebrow--dark">Start a conversation</span>
              <h2 id="contact-heading">Tell us what you want to build or automate.</h2>
              <p>
                Share a brief note about your workflow, website, or product idea. We will review
                it and follow up with next steps—no pushy sales decks.
              </p>

              <div className="contact-details">
                <div className="contact-detail-item">
                  <span className="contact-detail-label">Email (placeholder)</span>
                  <a className="contact-detail-value" href={`mailto:${brand.email}`}>
                    {brand.email}
                  </a>
                </div>
                <div className="contact-detail-item">
                  <span className="contact-detail-label">Location</span>
                  <span className="contact-detail-value">{brand.location}</span>
                </div>
                <div className="contact-detail-item">
                  <span className="contact-detail-label">Availability</span>
                  <span className="contact-detail-value">{brand.availability}</span>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              {submitted ? (
                <div className="form-success" role="status">
                  <h3>Enquiry draft ready</h3>
                  <p>
                    Thanks, {values.name}. Connect a form backend (e.g. Formspree, Resend, or an
                    API endpoint) to submit directly, or open this pre-filled email draft now.
                  </p>
                  <div className="hero-actions">
                    <a href={mailtoHref} className="btn btn--dark btn--sm">
                      Open email draft
                    </a>
                    <button
                      type="button"
                      className="btn btn--sm"
                      onClick={() => {
                        setSubmitted(false);
                        setValues(initialValues);
                      }}
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="form-row">
                    <div className="field">
                      <label htmlFor="contact-name">Name</label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        value={values.name}
                        onChange={(e) => setValues({ ...values, name: e.target.value })}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        required
                      />
                      {errors.name ? (
                        <span id="contact-name-error" className="field-error">
                          {errors.name}
                        </span>
                      ) : null}
                    </div>

                    <div className="field">
                      <label htmlFor="contact-email">Email</label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={values.email}
                        onChange={(e) => setValues({ ...values, email: e.target.value })}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        required
                      />
                      {errors.email ? (
                        <span id="contact-email-error" className="field-error">
                          {errors.email}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="contact-type">Project type</label>
                    <select
                      id="contact-type"
                      name="projectType"
                      value={values.projectType}
                      onChange={(e) => setValues({ ...values, projectType: e.target.value })}
                    >
                      {projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      placeholder="Briefly describe your goal, tools, or timeline..."
                      value={values.message}
                      onChange={(e) => setValues({ ...values, message: e.target.value })}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      required
                    />
                    {errors.message ? (
                      <span id="contact-message-error" className="field-error">
                        {errors.message}
                      </span>
                    ) : null}
                  </div>

                  <button type="submit" className="btn btn--dark">
                    Send enquiry
                  </button>
                  <p className="form-note">
                    Demo form — validates client-side and opens an email draft to {brand.email}.
                  </p>
                </>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
