import Link from "next/link";
import { notFound } from "next/navigation";
import { PricingTable } from "../../../components/pricing";
import { Reveal } from "../../../components/interaction";
import { ArrowLeft, Check, MessageCircle } from "lucide-react";
import { company, services } from "../../../data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  return service ? { title: `${service.title} | ARC Aircon Service`, description: service.summary } : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  if (!service) notFound();
  return <main className="shell package-detail">
    <Link className="package-back" href="/#services"><ArrowLeft size={17} aria-hidden="true" /> All aircon services</Link>
    <Reveal className="package-hero">
      <div className="package-intro">
        <h1>{service.title}</h1>
        <p>{service.summary}</p>
        <ul className="package-benefits">
          <li><Check size={17} aria-hidden="true" /> No GST or hidden fees</li>
          <li><Check size={17} aria-hidden="true" /> No advance payment</li>
        </ul>
      </div>
    </Reveal>
    <div className="package-options">
      <Reveal className="package-pricing">
        <PricingTable packages={[service]} />
        {service.slug === "general-servicing" && <p>Promotional rates from $18 per unit.</p>}
      </Reveal>
      <Reveal className="package-booking" delay={0.08}>
        <h2>Book this service</h2>
        <p>Message us with your preferred date and the number of aircon units you need serviced.</p>
        <a className="pill dark" href={company.whatsapp}><MessageCircle size={18} aria-hidden="true" /> Book on WhatsApp</a>
      </Reveal>
    </div>
  </main>;
}
