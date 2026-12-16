import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Button, Card, Container, SectionLabel } from '../components';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

type ServiceOption = 'Design' | 'Development' | 'Both';

interface ContactFormValues {
  name: string;
  email: string;
  service: ServiceOption;
  message: string;
  _gotcha: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

const CONTACT_EMAIL = 'derrickmuriithi07@gmail.com';

const DIRECT_CONTACT_LINKS = [
  {
    label: 'WhatsApp: +254 728 097 596',
    href: 'https://wa.me/254728097596?text=Hi%20Derrick%2C%20I%20found%20your%20portfolio',
    ariaLabel: 'Message Derrick on WhatsApp at +254 728 097 596 (opens in a new tab)',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/derrick-muriithi-5351b341a',
    ariaLabel: 'Visit Derrick Muriithi on LinkedIn (opens in a new tab)',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/beingickonic',
    ariaLabel: 'Visit Derrick Muriithi on GitHub (opens in a new tab)',
  },
] as const;

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  service: 'Both',
  message: '',
  _gotcha: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.service) {
    errors.service = 'Please select a service.';
  }

  if (values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return errors;
}

export function Contact() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');

  const formspreeId = import.meta.env.VITE_FORMSPREE_ID?.trim() ?? '';
  const isConfigured = formspreeId.length > 0;

  useEffect(() => {
    if (!isConfigured && import.meta.env.DEV) {
      console.error(
        '[Contact Form] Missing VITE_FORMSPREE_ID environment variable. Set VITE_FORMSPREE_ID in .env to enable submissions.'
      );
    }
  }, [isConfigured]);

  const handleFieldChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;

    setValues((prev) => ({ ...prev, [name]: value }));

    if (name in errors) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }

    if (status === 'success' || status === 'error') {
      setStatus('idle');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isConfigured || status === 'sending') {
      return;
    }

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus('sending');

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          service: values.service,
          message: values.message.trim(),
          _gotcha: values._gotcha,
          _subject: 'New project enquiry from Graphik Grid site',
        }),
      });

      if (!response.ok) {
        setStatus('error');
        return;
      }

      setValues(INITIAL_VALUES);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const baseInputClass =
    'rounded-control border bg-surface px-4 py-2.5 font-body text-sm text-ink placeholder:text-ink-secondary/60 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/20';

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="py-16 sm:py-20 lg:py-28 scroll-mt-20 lg:scroll-mt-24 border-t border-hairline"
    >
      <Container>
        <SectionLabel
          index="08"
          label="CONTACT"
          title="Let's build something memorable"
          titleId="contact-title"
          description="Have an upcoming project, brand challenge, or website to bring to life? Get in touch directly."
          className="mb-10"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-ink-secondary mb-2">
                // DIRECT INQUIRIES
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-heading text-2xl sm:text-3xl font-bold text-cobalt hover:text-cobalt-hover transition-colors break-all sm:break-normal"
              >
                {CONTACT_EMAIL}
              </a>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                {DIRECT_CONTACT_LINKS.map((item) => (
                  <Button
                    key={item.label}
                    href={item.href}
                    variant="secondary"
                    size="sm"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.ariaLabel}
                    className="hover:border-cobalt hover:text-cobalt"
                  >
                    {item.label}
                  </Button>
                ))}
              </div>
              <p className="mt-4 text-sm text-ink-secondary leading-relaxed">
                Currently open for select freelance visual identity systems, web applications, and consulting projects.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-hairline">
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-ink-secondary block mb-3">
                // NETWORK &amp; SOCIAL
              </span>
              <div className="flex flex-wrap gap-4 font-mono text-xs">
                <a href="https://github.com/beingickonic" target="_blank" rel="noopener noreferrer" className="text-ink hover:text-cobalt link-signal">GitHub</a>
                <a href="https://behance.net" target="_blank" rel="noreferrer" className="text-ink hover:text-cobalt link-signal">Behance</a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-ink hover:text-cobalt link-signal">LinkedIn</a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-ink hover:text-cobalt link-signal">Instagram</a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Card className="p-6 sm:p-8">
              <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Honeypot spam trap: visually hidden and skipped in tab order */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="_gotcha">Leave this field empty</label>
                  <input
                    id="_gotcha"
                    name="_gotcha"
                    type="text"
                    value={values._gotcha}
                    onChange={handleFieldChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-mono text-xs uppercase text-ink-secondary">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={values.name}
                      onChange={handleFieldChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      placeholder="Jane Doe"
                      className={`${baseInputClass} ${
                        errors.name ? 'border-signal' : 'border-hairline'
                      }`}
                    />
                    {errors.name && (
                      <p id="name-error" className="font-mono text-xs text-signal">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="font-mono text-xs uppercase text-ink-secondary">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={values.email}
                      onChange={handleFieldChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      placeholder="jane@example.com"
                      className={`${baseInputClass} ${
                        errors.email ? 'border-signal' : 'border-hairline'
                      }`}
                    />
                    {errors.email && (
                      <p id="email-error" className="font-mono text-xs text-signal">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="service" className="font-mono text-xs uppercase text-ink-secondary">
                    Service Needed
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={values.service}
                    onChange={handleFieldChange}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'service-error' : undefined}
                    className={`${baseInputClass} ${
                      errors.service ? 'border-signal' : 'border-hairline'
                    }`}
                  >
                    <option value="Design">Design</option>
                    <option value="Development">Development</option>
                    <option value="Both">Both</option>
                  </select>
                  {errors.service && (
                    <p id="service-error" className="font-mono text-xs text-signal">
                      {errors.service}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="font-mono text-xs uppercase text-ink-secondary">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    minLength={10}
                    value={values.message}
                    onChange={handleFieldChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    placeholder="Tell me about your project scope, timeline, and goals..."
                    className={`${baseInputClass} resize-none ${
                      errors.message ? 'border-signal' : 'border-hairline'
                    }`}
                  />
                  {errors.message && (
                    <p id="message-error" className="font-mono text-xs text-signal">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={status === 'sending' || !isConfigured}
                    className="w-full sm:w-auto self-start disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'sending' ? 'Sending...' : 'Send Message'}
                  </Button>

                  {status === 'success' && (
                    <p
                      role="status"
                      aria-live="polite"
                      className="rounded-control border border-cobalt/30 bg-cobalt/5 px-4 py-3 font-mono text-xs text-ink"
                    >
                      Thanks, your message has been sent. I&apos;ll reply within 24 hours.
                    </p>
                  )}

                  {status === 'error' && (
                    <p
                      role="alert"
                      className="rounded-control border border-signal/40 bg-signal/5 px-4 py-3 font-mono text-xs text-ink"
                    >
                      Something went wrong. Please email me directly at{' '}
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="font-semibold text-cobalt underline underline-offset-2"
                      >
                        {CONTACT_EMAIL}
                      </a>
                      .
                    </p>
                  )}
                </div>
              </form>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
