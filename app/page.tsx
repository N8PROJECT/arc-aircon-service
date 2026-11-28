import Image from "next/image";
import { ArrowUpRight, BadgeDollarSign, MessageCircle, ShieldCheck, Wrench } from "lucide-react";
import { Reveal, Testimonials } from "../components/interaction";
import { company, services } from "../data/site";

const features = [
  { title: "BCA & bizSAFE Certified", description: "Backed by AR Contractor Pte Ltd with over a decade of proven residential and commercial track record.", icon: ShieldCheck },
  { title: "No Advance Payment Needed", description: "Pay only after our technicians complete the job to your satisfaction.", icon: BadgeDollarSign },
  { title: "All Major Brands Covered", description: "Experienced with Daikin, Mitsubishi Electric, Panasonic, LG, Midea, Toshiba, and Fujitsu.", icon: Wrench },
];

function ServicePill({ href, children }: { href: string; children: string }) {
  return <a className="pill primary" href={href}>{children}<span className="round dark"><ArrowUpRight size={17} aria-hidden="true" /></span></a>;
}

function Photo({ name, alt, sizes, preload = false }: { name: string; alt: string; sizes: string; preload?: boolean }) {
  return <Image src={`/images/${name}`} alt={alt} fill sizes={sizes} preload={preload} />;
}

export default function HomePage() {
  return <>
    <a className="skip" href="#main-content">Skip to content</a>

    <main id="main-content">
      <section className="shell hero" aria-labelledby="hero-heading">
        <Reveal className="intro-grid">
          <div>
            <span className="hero-eyebrow">BCA REGISTERED &amp; bizSAFE LEVEL 3 CERTIFIED</span>
            <h1 id="hero-heading">{company.headline}</h1>
          </div>
          <div>
            <p>{company.description}</p>
            <div className="hero-actions">
              <a className="pill dark" href={company.whatsapp}><MessageCircle size={18} aria-hidden="true" />WhatsApp Us for Instant Booking</a>
              <a className="pill outline" href="/services#pricing">View Pricing Packages</a>
            </div>
          </div>
        </Reveal>
        <Reveal className="hero-frame">
          <div className="hero-photo"><Photo name="hero.png" alt="" sizes="calc(100vw - 2 * clamp(20px, 4vw, 64px))" preload /></div>
          <div className="hero-tags"><span>BCA registered</span><span>bizSAFE Level 3</span><span>24-hour service</span></div>
          <div className="experience">
            <div><strong>{company.experience}</strong> Yrs</div>
            <div className="experience-team">Aircon experience</div>
          </div>
        </Reveal>
      </section>

      <section className="shell section" id="about" aria-labelledby="about-heading">
        <Reveal className="intro-grid">
          <h2 id="about-heading">Woodlands-Based Aircon Specialists with 10+ Years Experience</h2>
          <div>
            <p>{company.story}</p>
            <ul className="about-highlights">
              <li>Same-Day &amp; 7-Day Islandwide Service</li>
              <li>100% Transparent Rates — No GST or Hidden Fees</li>
              <li>Service Warranty on All Chemical Overhauls &amp; Repairs</li>
            </ul>
          </div>
        </Reveal>
        <div className="proof">
          <Reveal className="proof-team photo"><Photo name="about-left.png" alt="" sizes="(min-width: 1024px) 31vw, 90vw" /></Reveal>
          <Reveal className="metric metric-license" delay={0.07}><strong>BCA</strong><p>Registered contractor</p></Reveal>
          <Reveal className="metric metric-rating" delay={0.12}><strong>{company.rating} ★</strong><p>{company.reviewCount} Google reviews</p></Reveal>
          <Reveal className="proof-tech photo" delay={0.15}><Photo name="about-right.jpg" alt="Residential buildings beside a park in Singapore" sizes="(min-width: 1024px) 26vw, 90vw" /></Reveal>
        </div>
      </section>

      <section className="shell section" id="services" aria-labelledby="services-heading">
        <Reveal className="section-top">
          <h2 id="services-heading">Aircon Services</h2>
          <ServicePill href="/services">View all services</ServicePill>
        </Reveal>
        <div className="services-grid">
          {services.map((service, index) => <Reveal key={service.slug} delay={index * 0.07}>
            <a className="service-card" href={`/services/${service.slug}`}>
              <div className="service-copy">
                <h3>{service.title}</h3>
                <span className="pill outline">View Package</span>
              </div>
            </a>
          </Reveal>)}
        </div>
      </section>

      <section className="shell section values-grid" aria-labelledby="values-heading">
        <Reveal className="value-intro"><h2 id="values-heading">Why choose ARC Aircon Service?</h2><p>Aircon care for HDB flats, condos and commercial properties across Singapore.</p></Reveal>
        <Reveal className="value-photo photo"><Photo name="why-choose.png" alt="" sizes="(min-width: 1024px) 35vw, 90vw" /></Reveal>
        <ul className="features">
          {features.map(({ title, description, icon: Icon }, index) => <li className={`feature-slot feature-${index + 1}`} key={title}>
            <Reveal className="feature" delay={index * 0.04}>
              <span className="round"><Icon size={20} aria-hidden="true" /></span>
              <h3>{title}</h3><p>{description}</p>
            </Reveal>
          </li>)}
        </ul>
      </section>

      <Testimonials />

      <section className="contact" id="contact" aria-labelledby="contact-heading">
        <Reveal className="shell cta">
          <div className="cta-copy"><h2 id="contact-heading">Need Aircon Servicing Today?</h2>
            <p>Message us on WhatsApp for same-day slots across Singapore.</p>
            <a className="pill dark call" href={company.whatsapp}>WhatsApp {company.phone.display}<span className="round"><MessageCircle size={18} aria-hidden="true" /></span></a>
          </div>
          <div className="cta-mark" aria-hidden="true">ARC</div>
        </Reveal>
      </section>
    </main>

  </>;
}
