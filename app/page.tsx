import Link from 'next/link';
import { ArrowLeftRight, ArrowRight, Building2, CalendarDays, Home, Landmark, Warehouse } from 'lucide-react';
import Calculator from '../components/Calculator';
import { Footer, Header } from '../components/SiteShell';
import './home.css';
import './home-booking.css';
import './results.css';
import './results-refine.css';
import './calculator-continuity.css';
import './location.css';
import './services.css';
import './services-grid.css';
import './how.css';
import './how-copy.css';
import './contact-footer.css';
import './joe-portrait.css';

const services = [
  ['Residential mortgages', 'Guidance across your residential mortgage journey, from buying your first home to moving or remortgaging.', Home],
  ['Buy-to-let', 'Support with all aspects of buy-to-let finance for landlords and property investors.', Building2],
  ['Semi-commercial', 'Explore finance options for mixed-use and semi-commercial property.', Warehouse],
  ['Commercial lending', 'Guidance on commercial property lending suited to your circumstances.', Landmark],
  ['Bridging finance', 'Short-term finance guidance when timing and flexibility matter.', ArrowLeftRight],
];

export default function HomePage() {
  return (
    <>
      <Header overlay />
      <main>
        <section className="hero">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">JP Mortgage Solutions</div>
              <h1 className="serif"><span>Your home.</span><span>Your future.</span><span>Our expertise.</span></h1>
              <p>Personal mortgage guidance to help you make your next move with confidence.</p>
              <div className="home-booking-actions">
                <Link className="btn btn-pink" href="/book-appointment">Book a Free Consultation <CalendarDays size={17} /></Link>
                <Link className="btn btn-outline" href="/services">Explore our services <ArrowRight size={17} /></Link>
              </div>
            </div>
            <Calculator />
          </div>
        </section>
        <section className="section services-section">
          <div className="shell">
            <div className="eyebrow">Our mortgage services</div>
            <div className="center"><h2 className="serif">Mortgage support tailored to you</h2><p className="lead">Expert, impartial advice for every stage of your property journey.</p></div>
            <div className="services">
              {services.map(([title, description, Icon]) => {
                const ServiceIcon = Icon as typeof Home;
                return <article className="service" key={title as string}><div className="service-icon"><ServiceIcon size={23} /></div><h3 className="serif">{title as string}</h3><p>{description as string}</p></article>;
              })}
            </div>
            <div className="center"><Link className="btn btn-outline pink-outline" href="/services">Explore our services <ArrowRight size={16} /></Link></div>
          </div>
        </section>
        <section className="section how">
          <div className="shell how-grid">
            <div><div className="eyebrow">How it works</div><h2 className="serif">A simpler way to find your home</h2></div>
            <div className="steps">
              <article className="step"><div className="num">1</div><div><h3>Set your budget</h3><p>Tell us about your income, deposit and monthly budget.</p></div></article>
              <article className="step"><div className="num">2</div><div><h3>Explore properties</h3><p>Get matched to properties that fit your budget.</p></div></article>
              <article className="step"><div className="num">3</div><div><h3>Speak to Joe</h3><p>When you&apos;re ready, Joe will guide you through your options.</p></div></article>
            </div>
          </div>
        </section>
        <section className="joe">
          <div className="shell joe-grid">
            <div className="joe-photo" role="img" aria-label="JP Mortgage Solutions" />
            <div><div className="eyebrow" style={{ color: '#f6d6e9' }}>Let&apos;s find your next home</div><h2 className="serif">Speak with Joe Pointon</h2><p>Whether you&apos;re a first-time buyer, moving home or remortgaging, Joe is here to help with expert, friendly advice.</p></div>
            <div className="joe-actions"><a className="btn btn-pink" href="tel:+447770629225">+44 7770 629225 <ArrowRight size={17} /></a><Link className="btn btn-outline" href="/contact">Send a message <ArrowRight size={17} /></Link></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
