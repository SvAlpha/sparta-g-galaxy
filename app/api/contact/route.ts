import { validateContactForm } from '@/lib/contact-validation';

function hasFilledHoneypot(payload: unknown): boolean {
  return (
    typeof payload === 'object' &&
    payload !== null &&
    !Array.isArray(payload) &&
    'website' in payload &&
    typeof payload.website === 'string' &&
    payload.website.trim().length > 0
  );
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ message: 'Submit a valid enquiry.' }, { status: 400 });
  }

  if (hasFilledHoneypot(payload)) {
    return Response.json({ message: 'Enquiry received.' });
  }

  const validation = validateContactForm(payload);
  if (!validation.isValid) {
    return Response.json(
      {
        message: 'Please review the highlighted fields.',
        fieldErrors: validation.fieldErrors,
      },
      { status: 400 },
    );
  }

  // TODO: Connect Resend or another email service to deliver enquiries.
  return Response.json({ message: 'Enquiry received.' });
}
