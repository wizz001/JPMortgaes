import { SendEmailCommand, SESv2Client } from '@aws-sdk/client-sesv2';
import type { ContactEnquiry } from './contact';

const region = process.env.AWS_REGION?.trim();
const fromEmail = process.env.SES_FROM_EMAIL?.trim();
const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
const ses = region ? new SESv2Client({ region, maxAttempts: 3 }) : null;

export class ContactDeliveryConfigurationError extends Error {
  constructor() {
    super('Contact delivery is not configured.');
    this.name = 'ContactDeliveryConfigurationError';
  }
}

const oneLine = (value: string) => value.replace(/[\r\n]+/g, ' ').trim();

export function formatContactEmail(enquiry: ContactEnquiry, receivedAt: Date) {
  const service = oneLine(enquiry.service);
  const subject = service ? `Website mortgage enquiry: ${service}` : 'Website mortgage enquiry';
  const body = [
    'A new enquiry was submitted through jpmortgagesolutions.uk.',
    '',
    `Received: ${receivedAt.toISOString()}`,
    `Name: ${oneLine(enquiry.name)}`,
    `Email: ${oneLine(enquiry.email)}`,
    `Service: ${service || 'Not specified'}`,
    'Consent to respond: Yes',
    '',
    'Message:',
    enquiry.message,
  ].join('\n');

  return { subject, body };
}

export async function deliverContactEnquiry(enquiry: ContactEnquiry) {
  if (!ses || !fromEmail || !toEmail) throw new ContactDeliveryConfigurationError();

  const email = formatContactEmail(enquiry, new Date());
  await ses.send(new SendEmailCommand({
    FromEmailAddress: fromEmail,
    Destination: { ToAddresses: [toEmail] },
    ReplyToAddresses: [enquiry.email],
    Content: {
      Simple: {
        Subject: { Data: email.subject, Charset: 'UTF-8' },
        Body: { Text: { Data: email.body, Charset: 'UTF-8' } },
      },
    },
  }));
}
