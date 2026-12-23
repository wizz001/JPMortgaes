import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CalendarDays, Check, ExternalLink, Phone } from 'lucide-react';
import { Footer, Header } from '../../components/SiteShell';
import './book-appointment.css';

export const metadata: Metadata = {
  title: 'Book a free mortgage consultation',
  description: 'Choose a convenient time for a free mortgage consultation with JP Mortgage Solutions.',
};

function getBookingsUrl() {
  const value = process.env.NEXT_PUBLIC_MS_BOOKINGS_URL;
  if (!value) return null;

  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.toString() : null;
  } catch {
    return null;
  }
}

export default function BookAppointmentPage() {
  const bookingsUrl = getBookingsUrl();

  return (
    <>
      <Header />
      <main>
        <section className="booking-hero">
          <div className="shell booking-hero-grid">
            <div className="booking-hero-copy">
              <div className="eyebrow">Free consultation</div>
              <h1 className="serif">Book Your Free Mortgage Consultation</h1>
              <p>
                Take the first step with a friendly, no-pressure conversation about your mortgage plans. Choose a convenient appointment and Joe will help you understand what may be possible.
              </p>
            </div>
            <div className="booking-card">
              <div className="booking-card-icon"><CalendarDays size={25} aria-hidden="true" /></div>
              <div className="eyebrow">Schedule online</div>
              <h2 className="serif">Choose your appointment</h2>
              <p>View current availability and select the date and time that suits you.</p>
              {bookingsUrl ? (
                <>
                  <a className="btn btn-pink booking-primary-action" href={bookingsUrl} target="_blank" rel="noopener noreferrer">
                    Choose a Date &amp; Time <ExternalLink size={17} aria-hidden="true" />
                  </a>
                  <small>Our secure scheduling page will open in a new tab.</small>
                </>
              ) : (
                <div className="booking-unavailable" role="status">
                  <p>Online scheduling is temporarily unavailable.</p>
                  <Link className="btn btn-pink" href="/contact">Contact us instead</Link>
                </div>
              )}
            </div>
          </div>
        </section>
        <section className="booking-expect" aria-labelledby="consultation-heading">
          <div className="shell">
            <div className="booking-section-heading">
              <div className="eyebrow">What to expect</div>
              <h2 className="serif" id="consultation-heading">A helpful first conversation, centred on you.</h2>
              <p>There is nothing you need to prepare perfectly. A few details about your plans and circumstances are enough to get started.</p>
            </div>
            <div className="consultation-grid">
              <article><span><Check size={18} aria-hidden="true" /></span><h3 className="serif">Talk through your plans</h3><p>Share where you are in your property journey, what you would like to achieve and any questions on your mind.</p></article>
              <article><span><Check size={18} aria-hidden="true" /></span><h3 className="serif">Explore the possibilities</h3><p>Joe will listen to your circumstances and explain relevant mortgage routes in clear, straightforward language.</p></article>
              <article><span><Check size={18} aria-hidden="true" /></span><h3 className="serif">Leave with clear next steps</h3><p>You will understand the practical next stage and can decide in your own time whether you would like further help.</p></article>
            </div>
            <div className="free-consultation-note">
              <CalendarDays size={26} aria-hidden="true" />
              <div><h3 className="serif">Free and without obligation</h3><p>Your initial consultation is free and without obligation. There is no payment required to book, and you are free to decide what you would like to do next.</p></div>
            </div>
          </div>
        </section>
        <section className="booking-contact">
          <div className="shell booking-contact-grid">
            <div><div className="eyebrow">Prefer to speak first?</div><h2 className="serif">Book in the way that feels right for you.</h2><p>If you would rather arrange your consultation directly, call Joe or send a message using the existing contact form.</p></div>
            <div className="booking-contact-actions">
              <a className="btn btn-pink" href="tel:+447770629225">07770 629225 <Phone size={17} aria-hidden="true" /></a>
              <Link className="btn btn-outline" href="/contact">Send a message <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
