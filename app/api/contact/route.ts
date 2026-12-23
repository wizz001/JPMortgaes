import { NextRequest, NextResponse } from 'next/server';
import {
  ContactDeliveryConfigurationError,
  deliverContactEnquiry,
} from '../../../lib/contact-delivery';
import { validateContactPayload } from '../../../lib/contact';

export const runtime = 'nodejs';

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;
const attempts = new Map<string, { count: number; reset: number }>();
const submissions = new Map<string, number>();

const clientKey = (request: NextRequest) => request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
const fingerprint = (value: { email: string; message: string }) => `${value.email}:${value.message}`;

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Invalid request.' }, { status: 400 });
  }

  const parsed = validateContactPayload(body);
  if (!parsed.valid) return NextResponse.json({ message: parsed.message }, { status: 400 });

  const now = Date.now();
  const key = clientKey(request);
  const state = attempts.get(key);
  if (state && state.reset > now && state.count >= MAX_REQUESTS) {
    return NextResponse.json({ message: 'Please wait before sending another enquiry.' }, { status: 429 });
  }
  attempts.set(key, { count: state && state.reset > now ? state.count + 1 : 1, reset: now + WINDOW_MS });

  const duplicate = fingerprint(parsed.data);
  if ((submissions.get(duplicate) ?? 0) > now - 10 * 60 * 1000) {
    return NextResponse.json({ message: 'This enquiry has already been received. Please wait before sending it again.' }, { status: 409 });
  }

  try {
    await deliverContactEnquiry(parsed.data);
    submissions.set(duplicate, now);
    return NextResponse.json({ message: 'Thank you. Your enquiry has been received.' }, { status: 202 });
  } catch (error) {
    if (error instanceof ContactDeliveryConfigurationError) {
      return NextResponse.json({ message: 'Enquiries are not configured for online delivery yet. Please call or email us instead.' }, { status: 503 });
    }
    console.error('Contact delivery failed.', {
      name: error instanceof Error ? error.name : 'UnknownError',
    });
    return NextResponse.json({ message: 'We could not send your enquiry right now. Please call or email us instead.' }, { status: 502 });
  }
}
