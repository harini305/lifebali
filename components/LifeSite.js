"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import EnquiryForm from "@/components/EnquiryForm";
import ExperienceBands from "@/components/ExperienceBands";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Motion from "@/components/Motion";
import RoomExplorer from "@/components/RoomExplorer";
import TextReveals from "@/components/TextReveals";
import { navItems } from "@/data/content";

export default function LifeSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [headerHidden, setHeaderHidden] = useState(false);
  const [activeRoom, setActiveRoom] = useState(0);
  const [interest, setInterest] = useState("General stay");

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const sections = ["home", ...navItems.map((item) => item.id), "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    const contact = document.getElementById("contact");
    const footerObserver = new IntersectionObserver(
      ([entry]) => setHeaderHidden(entry.isIntersecting),
      { rootMargin: "0px 0px -15% 0px", threshold: 0.05 },
    );
    footerObserver.observe(contact);
    return () => {
      observer.disconnect();
      footerObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const enquire = (subject) => {
    setInterest(subject);
    setMenuOpen(false);
    document.getElementById("contact")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  return (
    <>
      <Motion />
      <TextReveals />
      <header className={`site-header ${headerHidden ? "is-hidden" : ""}`}>
        <Link className="brand" href="#home" prefetch={false} aria-label="Life in Amed home">
          <Image src="/images/life-logo.png" alt="Life in Amed Bali" width={106} height={112} priority />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              prefetch={false}
              className={activeSection === item.id ? "is-active" : ""}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="button button-header desktop-enquire" href="#contact" prefetch={false}>
          Plan your stay
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </header>

      {menuOpen && (
        <nav className="mobile-menu" id="mobile-menu" aria-label="Mobile navigation">
          <Link href="#home" prefetch={false} onClick={() => setMenuOpen(false)}>Home</Link>
          {navItems.map((item) => (
            <Link key={item.id} href={item.href} prefetch={false} onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link className="button button-light" href="#contact" prefetch={false} onClick={() => setMenuOpen(false)}>
            Plan your stay
          </Link>
        </nav>
      )}

      <main className="page-flow">
        <Hero />

        <section className="section about-screen" id="about">
          <div className="about-layout">
            <div className="about-copy">
              <h2>Life moves gently here.</h2>
              <p className="lead">
                Six garden cottages and three private villas sit directly on one of East Bali’s quiet beaches.
              </p>
              <p>
                Life in Amed blends traditional Balinese craft with modern comfort. Fragrant gardens lead to the pool, the restaurant and a beach where colourful jukung boats rest between fishing trips.
              </p>
              <div className="about-place">
                <span>Lean Village, Amed, Karangasem</span>
                <span>About 2½ hours from Bali airport, with collection available</span>
              </div>
            </div>
            <div className="about-collage" data-reveal>
              <figure className="about-photo about-photo-main">
                <div>
                  <Image src="/images/about-boats.webp" alt="Traditional jukung boats on the beach at Life in Amed" fill sizes="(max-width: 800px) 65vw, 32vw" data-parallax />
                </div>
                <figcaption>Jukung boats on our beach</figcaption>
              </figure>
              <figure className="about-photo about-photo-top">
                <div>
                  <Image src="/images/about-love.webp" alt="Love letters and a colourful Balinese offering inside the hotel" fill sizes="(max-width: 800px) 34vw, 18vw" />
                </div>
                <figcaption>Balinese details</figcaption>
              </figure>
              <figure className="about-photo about-photo-bottom">
                <div>
                  <Image src="/images/about-garden.webp" alt="Green sun loungers among palms in the hotel garden" fill sizes="(max-width: 800px) 42vw, 22vw" />
                </div>
                <figcaption>Room to slow down</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="section rooms-screen" id="rooms">
          <RoomExplorer active={activeRoom} onChange={setActiveRoom} onEnquire={enquire} />
        </section>

        <section className="section experience-screen" id="experiences">
          <ExperienceBands />
        </section>

        <section className="section gallery-screen" id="gallery">
          <Gallery />
        </section>

        <section className="section contact-screen" id="contact">
          <div className="contact-layout">
            <div className="contact-copy">
              <h2>Find your Life in Amed</h2>
              <p>Tell us what you have in mind. We’ll help with rooms, transfers, classes and retreats.</p>
              <address>
                <span>Lean Village, Bunutan</span>
                <span>Amed, Bali, Indonesia</span>
              </address>
              <div className="contact-links">
                <a href="tel:+6236323152">+62 363 23152</a>
                <a href="mailto:lifereservation@hotmail.com">lifereservation@hotmail.com</a>
              </div>
              <p className="contact-transfer">Airport and island-wide collection can be arranged with the hotel.</p>
            </div>
            <div className="contact-visual">
              <Image src="/images/gallery-pool.webp" alt="Life in Amed garden and swimming pool at dusk" fill sizes="(max-width: 800px) 0px, 22vw" />
            </div>
            <div className="contact-form-wrap">
              <h3>Plan your stay</h3>
              <EnquiryForm interest={interest} onInterestChange={setInterest} />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <Link className="footer-brand" href="#home" prefetch={false}>Life in Amed</Link>
        <nav aria-label="Footer navigation">
          {navItems.map((item) => <Link key={item.id} href={item.href} prefetch={false}>{item.label}</Link>)}
          <Link href="#contact" prefetch={false}>Contact</Link>
        </nav>
        <p>Beachfront living in East Bali</p>
      </footer>

      <a
        className={`whatsapp ${headerHidden ? "is-hidden" : ""}`}
        href="https://wa.me/6281337057557?text=Hello%20Life%20in%20Amed%2C%20I%20would%20like%20to%20ask%20about%20a%20stay."
        aria-label="Message Life in Amed on WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.5 4.1 1.6 5.9L.2 24l6.5-1.7a11.8 11.8 0 0 0 5.4 1.4h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.5-8.4Zm-8.3 18.2h-.1a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.8 1 1-3.7-.2-.4a9.8 9.8 0 1 1 8.5 4.7Zm5.4-7.3c-.3-.2-1.8-.9-2-1-.3-.1-.5-.2-.7.1l-1 1.2c-.2.2-.4.2-.7.1-1.8-.9-3-1.6-4.2-3.7-.3-.5.3-.5.9-1.7.1-.2 0-.4 0-.6l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.3 1.4 3.6c.2.2 2.5 3.8 6 5.3 2.2 1 3.1 1 4.2.9.7-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.2-.6-.4Z" />
        </svg>
      </a>
    </>
  );
}
