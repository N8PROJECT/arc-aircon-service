import Link from "next/link";
import { ArrowLeft, Droplets, Fan, MessageCircle, Wrench } from "lucide-react";
import { Reveal } from "../../components/interaction";
import { PricingTable } from "../../components/pricing";
import { company, services } from "../../data/site";

export const metadata = {
  title: "Aircon Services & Pricing | ARC Aircon Service",
  description: "Compare General Servicing, Chemical Wash, and Full Chemical Overhaul prices for up to five aircon units.",
};

const serviceIcons = {
  "general-servicing": Fan,
  "chemical-wash": Droplets,
  "full-chemical-overhaul": Wrench,
};

export default function ServicesPage() {
  return <main className="shell package-detail services-catalog">
    <Link className="package-back" href="/#services">
      <ArrowLeft size={17} aria-hidden="true" /> Back to home
    </Link>

    <Reveal className="catalog-hero">
      <div>
        <h1>Aircon services &amp; pricing</h1>
        <p>Compare packages for one to five units. No GST, hidden fees, or advance payment.</p>
      </div>
      <a className="pill dark" href="#pricing">Compare Prices</a>
    </Reveal>

    <ul className="catalog-grid" aria-label="Aircon service packages">
      {services.map((service, index) => {
        const Icon = serviceIcons[service.slug];
        return <li key={service.slug}>
          <Reveal className="catalog-card" delay={index * 0.07}>
            <span className="round catalog-icon"><Icon size={22} aria-hidden="true" /></span>
            <h2>{service.title}</h2>
            <p>{service.summary}</p>
            <Link className="pill outline" href={`/services/${service.slug}`} aria-label={`View package for ${service.title}`}>
              View Package
            </Link>
          </Reveal>
        </li>;
      })}
    </ul>

    <section id="pricing" aria-label="Compare package prices">
      <Reveal className="catalog-pricing">
        <PricingTable />
        <p>General Servicing promotional rates start at $18 per unit.</p>
      </Reveal>
    </section>

    <Reveal className="catalog-booking">
      <div>
        <h2>Ready to book?</h2>
        <p>Message us on WhatsApp to check available slots.</p>
      </div>
      <a className="pill dark" href={company.whatsapp}>
        <MessageCircle size={18} aria-hidden="true" /> Book on WhatsApp
      </a>
    </Reveal>
  </main>;
}
