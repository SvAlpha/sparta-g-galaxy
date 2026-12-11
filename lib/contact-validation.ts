import { CONTACT_SERVICE_OPTIONS } from '@/content/services';

export type ContactField =
  | 'fullName'
  | 'email'
  | 'phone'
  | 'company'
  | 'service'
  | 'message'
  | 'consent';

export type ContactFormValues = {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  consent: boolean;
  website: string;
};

export type ContactFieldErrors = Partial<Record<ContactField, string>>;

type ContactValidation = {
  values: ContactFormValues;
  fieldErrors: ContactFieldErrors;
  isValid: boolean;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const readText = (record: Record<string, unknown>, key: string): string =>
  typeof record[key] === 'string' ? record[key].trim() : '';

export function validateContactForm(payload: unknown): ContactValidation {
  const record = isRecord(payload) ? payload : {};
  const values: ContactFormValues = {
    fullName: readText(record, 'fullName'),
    email: readText(record, 'email'),
    phone: readText(record, 'phone'),
    company: readText(record, 'company'),
    service: readText(record, 'service'),
    message: readText(record, 'message'),
    consent: record.consent === true,
    website: readText(record, 'website'),
  };
  const fieldErrors: ContactFieldErrors = {};

  if (!values.fullName) fieldErrors.fullName = 'Enter your full name.';
  else if (values.fullName.length > 100) fieldErrors.fullName = 'Use 100 characters or fewer.';

  if (!values.email) fieldErrors.email = 'Enter your email address.';
  else if (
    values.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)
  ) {
    fieldErrors.email = 'Enter a valid email address.';
  }

  if (!values.phone) fieldErrors.phone = 'Enter your phone or WhatsApp number.';
  else if (!/^[+()\d\s.-]{7,40}$/.test(values.phone)) {
    fieldErrors.phone = 'Enter a valid phone number.';
  }

  if ('company' in record && typeof record.company !== 'string') {
    fieldErrors.company = 'Enter a valid company name.';
  } else if (values.company.length > 120) {
    fieldErrors.company = 'Use 120 characters or fewer.';
  }

  if (!CONTACT_SERVICE_OPTIONS.some(({ value }) => value === values.service)) {
    fieldErrors.service = 'Choose a service from the list.';
  }

  if (!values.message) fieldErrors.message = 'Enter a message.';
  else if (values.message.length < 10) fieldErrors.message = 'Use at least 10 characters.';
  else if (values.message.length > 3000) fieldErrors.message = 'Use 3,000 characters or fewer.';

  if (!values.consent) fieldErrors.consent = 'Please agree to be contacted about your enquiry.';

  return {
    values,
    fieldErrors,
    isValid: Object.keys(fieldErrors).length === 0,
  };
}
