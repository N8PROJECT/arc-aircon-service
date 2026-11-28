import { Snowflake } from "lucide-react";
import { NavLinks, Reveal } from "./interaction";
import { company, services } from "../data/site";

export function SiteFooter() {
  return <footer>
      <div className="shell">
        <Reveal className="footer-grid">
          <div className="footer-brand">
            <a className="logo" href="/" aria-label="ARC Aircon Service home"><Snowflake size={26} aria-hidden="true" />{company.name}</a>
            <address>
              <strong>{company.name} ({company.parent})</strong><br />
              {company.address}<br />
              {company.hours}<br />
              24-hour service available<br />
              <a href={`tel:${company.phone.e164}`}>{company.phone.display}</a><br />
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </address>
          </div>
          <nav aria-label="Footer navigation"><NavLinks /></nav>
          <nav aria-label="Footer services">{services.map(service => <a key={service.slug} href={`/services/${service.slug}`}>{service.title}</a>)}</nav>
        </Reveal>
        <div className="footer-bottom"><span>A division of {company.parent}</span><span>© {new Date().getFullYear()} {company.name}</span></div>
      </div>
    </footer>;
}
