"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { company, reviews } from "../data/site";

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reducedMotion = useReducedMotion();
  return <MotionConfig reducedMotion="user">
    <motion.div className={className} initial={false} variants={{
      rest: { opacity: reducedMotion ? 1 : 0.65, y: reducedMotion ? 0 : 24, transition: { duration: 0 } },
      entered: { opacity: 1, y: 0, transition: { delay, duration: reducedMotion ? 0 : 0.55, ease: [0.2, 0.8, 0.2, 1] } },
    }} whileInView="entered" animate="rest" viewport={{ once: false, amount: "some" }} data-reveal>
      {children}
    </motion.div>
  </MotionConfig>;
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <header className="site-header" data-scrolled={scrolled}>
    <div className="shell header flex items-center justify-between">
      <Link className="header-logo" href="/" aria-label="ARC Aircon Service home">
        <Image src="/images/logo.png" alt="" fill sizes="158px" />
      </Link>
      <nav className="desktop-nav items-center" aria-label="Main navigation">
        <NavLinks /><a className="pill dark" href={company.whatsapp}>Get a Quote</a>
      </nav>
      <MobileNav />
    </div>
  </header>;
}

export function NavLinks() {
  return <>
    <a href="/#about">About</a><a href="/#services">Services</a>
    <a href="/#testimonials">Reviews</a>
    <a href="/#contact">Contact</a>
  </>;
}

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return <div className="mobile-nav" onKeyDown={(event) => {
    if (event.key === "Escape" && open) { setOpen(false); button.current?.focus(); }
  }}>
    <button ref={button} className="round menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
      {open ? <X /> : <Menu />}
    </button>
    <nav id="mobile-menu" hidden={!open} aria-label="Mobile navigation" onClick={(event) => {
      if ((event.target as HTMLElement).closest("a")) setOpen(false);
    }}>
      <NavLinks /><a className="pill dark" href={company.whatsapp}>Get a Quote</a>
    </nav>
  </div>;
}

export function Testimonials() {
  return <section className="shell section" id="testimonials" aria-labelledby="review-heading">
    <Reveal className="section-top">
      <div>
        <h2 id="review-heading">What customers say</h2>
        <p>{company.rating} ★ Average Rating on Google ({company.reviewCount} Verified Reviews)</p>
      </div>
    </Reveal>
    <div className="customer-reviews">
      {reviews.map(review => <Reveal key={review}>
        <figure className="review customer-review">
          <blockquote className="review-panel"><p>“{review}”</p></blockquote>
          <figcaption className="reviewer featured"><strong>Verified Google Review</strong></figcaption>
        </figure>
      </Reveal>)}
    </div>
  </section>;
}
