'use client';

import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Label from '@/components/ui/Label';
import Textarea from '@/components/ui/Textarea';
import { CONTACT_SERVICE_OPTIONS } from '@/content/services';
import {
  validateContactForm,
  type ContactField,
  type ContactFieldErrors,
  type ContactFormValues,
} from '@/lib/contact-validation';

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  message: '',
  consent: false,
  website: '',
};

const FIELD_LABELS: Record<ContactField, string> = {
  fullName: 'Full name',
  email: 'Email address',
  phone: 'Phone / WhatsApp',
  company: 'Company (optional)',
  service: 'Service interested in',
  message: 'Message',
  consent: 'Consent',
};

const CONTACT_FIELDS: ContactField[] = [
  'fullName',
  'email',
  'phone',
  'company',
  'service',
  'message',
  'consent',
];

function readServerFieldErrors(result: unknown): ContactFieldErrors {
  if (
    typeof result !== 'object' ||
    result === null ||
    !('fieldErrors' in result) ||
    typeof result.fieldErrors !== 'object' ||
    result.fieldErrors === null
  ) {
    return {};
  }

  const fieldErrors: ContactFieldErrors = {};
  for (const field of CONTACT_FIELDS) {
    const message = Reflect.get(result.fieldErrors, field);
    if (typeof message === 'string') fieldErrors[field] = message;
  }
  return fieldErrors;
}

export default function ContactForm() {
  const searchParams = useSearchParams();
  const [values, setValues] = useState(() => ({
    ...INITIAL_VALUES,
    service:
      CONTACT_SERVICE_OPTIONS.find(({ value }) => value === searchParams.get('service'))?.value ?? '',
  }));
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [statusMessage, setStatusMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSending, setIsSending] = useState(false);

  function updateField<K extends keyof ContactFormValues>(field: K, value: ContactFormValues[K]) {
    setValues((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
    setStatusMessage('');
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const validation = validateContactForm({
      ...values,
      website: String(formData.get('website') ?? ''),
    });

    setFieldErrors(validation.fieldErrors);
    setIsSuccess(false);
    setStatusMessage('');
    if (!validation.isValid) return;

    setIsSending(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.values),
      });
      const result: unknown = await response.json();

      if (!response.ok) {
        setFieldErrors(readServerFieldErrors(result));
        throw new Error('Please review the highlighted fields and try again.');
      }

      setIsSuccess(true);
      setStatusMessage('Thank you, we will respond within one business day.');
      setValues(INITIAL_VALUES);
    } catch (error) {
      setIsSuccess(false);
      setStatusMessage(
        error instanceof Error && error.message
          ? error.message
          : 'We could not submit your enquiry. Please try again.',
      );
    } finally {
      setIsSending(false);
    }
  }

  function fieldError(field: ContactField) {
    return fieldErrors[field] ? (
      <p id={`${field}-error`} className="mt-2 text-sm text-red-800" role="alert">
        {fieldErrors[field]}
      </p>
    ) : null;
  }

  if (isSuccess) {
    return (
      <div className="rounded-card border border-gold-700/40 bg-white p-6 sm:p-8" role="status">
        <h2 className="font-display text-3xl font-medium text-navy-950">Thank you</h2>
        <p className="mt-3 text-base leading-relaxed text-light-body">
          {statusMessage}
        </p>
      </div>
    );
  }

  return (
    <form className="rounded-card border border-gold-500/25 bg-white p-6 pb-24 shadow-soft sm:p-8 sm:pb-20 lg:p-10 lg:pb-20" onSubmit={handleSubmit} noValidate>
      <h2 className="font-display text-3xl font-medium text-navy-950 sm:text-4xl">Send an enquiry</h2>
      <div aria-hidden className="hairline-gradient mt-5 h-px w-16" />
      <p className="mt-5 text-base leading-relaxed text-light-body">
        Share a few details and our team will be in touch.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="fullName">{FIELD_LABELS.fullName}</Label>
          <Input
            id="fullName"
            name="fullName"
            autoComplete="name"
            value={values.fullName}
            onChange={(event) => updateField('fullName', event.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={fieldErrors.fullName ? 'fullName-error' : undefined}
            required
          />
          {fieldError('fullName')}
        </div>
        <div>
          <Label htmlFor="email">{FIELD_LABELS.email}</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => updateField('email', event.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'email-error' : undefined}
            required
          />
          {fieldError('email')}
        </div>
        <div>
          <Label htmlFor="phone">{FIELD_LABELS.phone}</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => updateField('phone', event.target.value)}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? 'phone-error' : undefined}
            required
          />
          {fieldError('phone')}
        </div>
        <div>
          <Label htmlFor="company">{FIELD_LABELS.company}</Label>
          <Input
            id="company"
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={(event) => updateField('company', event.target.value)}
            aria-invalid={Boolean(fieldErrors.company)}
            aria-describedby={fieldErrors.company ? 'company-error' : undefined}
          />
          {fieldError('company')}
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="service">{FIELD_LABELS.service}</Label>
          <select
            id="service"
            name="service"
            className="min-h-12 w-full rounded-btn border border-sand-deep bg-white px-4 py-3 text-base text-ink focus-visible:border-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700/30 aria-[invalid=true]:border-red-700"
            value={values.service}
            onChange={(event) => updateField('service', event.target.value)}
            aria-invalid={Boolean(fieldErrors.service)}
            aria-describedby={fieldErrors.service ? 'service-error' : undefined}
            required
          >
            <option value="" disabled>
              Select a service
            </option>
            {CONTACT_SERVICE_OPTIONS.map((service) => (
              <option key={service.value} value={service.value}>
                {service.label}
              </option>
            ))}
          </select>
          {fieldError('service')}
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="message">{FIELD_LABELS.message}</Label>
          <Textarea
            id="message"
            name="message"
            value={values.message}
            onChange={(event) => updateField('message', event.target.value)}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={fieldErrors.message ? 'message-error' : undefined}
            required
          />
          {fieldError('message')}
        </div>
      </div>

      <div className="sr-only" aria-hidden="true">
        <Label htmlFor="website">Leave this field empty</Label>
        <Input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6">
        <div className="flex items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={(event) => updateField('consent', event.target.checked)}
            aria-invalid={Boolean(fieldErrors.consent)}
            aria-describedby={fieldErrors.consent ? 'consent-error' : undefined}
            className="mt-1 size-5 accent-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700 focus-visible:ring-offset-2"
            required
          />
          <Label htmlFor="consent" className="flex min-h-11 items-center font-normal leading-relaxed">
            I agree to be contacted about my enquiry.
          </Label>
        </div>
        {fieldError('consent')}
      </div>

      {statusMessage && (
        <p className="mt-5 text-sm text-red-800" role="alert" aria-live="polite">
          {statusMessage}
        </p>
      )}
      <Button className="mt-7 w-full sm:w-auto" type="submit" disabled={isSending}>
        {isSending ? 'Sending...' : 'Submit enquiry'}
      </Button>
    </form>
  );
}
