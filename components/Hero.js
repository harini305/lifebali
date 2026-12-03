"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { heroSlides } from "@/data/content";

export default function Hero() {
  const root = useRef(null);
  const frames = useRef([]);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from("[data-hero-intro]", {
        y: 24,
        opacity: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: "power3.out",
        delay: 0.15,
      });
    },
    { scope: root },
  );

  useEffect(() => {
    frames.current.forEach((frame, index) => {
      if (!frame) return;
      const selected = index === active;
      gsap.to(frame, {
        opacity: selected ? 1 : 0,
        duration: 1.6,
        ease: "sine.inOut",
        overwrite: "auto",
      });
      if (selected && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.fromTo(
          frame,
          { scale: 1.005 },
          { scale: 1.035, duration: 10, ease: "sine.inOut", overwrite: false },
        );
      }
    });
  }, [active]);

  useEffect(() => {
    const element = root.current;
    const observer = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting), {
      threshold: 0.2,
    });
    observer.observe(element);
    const onVisibility = () => setPlaying(!document.hidden && element.getBoundingClientRect().bottom > 0);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % heroSlides.length),
      6500,
    );
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <section className="hero" id="home" ref={root} aria-label="Life in Amed beach hotel">
      <div className="hero-media" aria-hidden="true">
        {heroSlides.map((slide, index) => (
          <div
            className="hero-frame"
            key={slide.src}
            ref={(element) => { frames.current[index] = element; }}
            style={{ opacity: index === 0 ? 1 : 0 }}
          >
            <Image
              src={slide.src}
              alt=""
              fill
              priority={index === 0}
              sizes="100vw"
              style={{ objectPosition: slide.position }}
            />
          </div>
        ))}
      </div>
      <div className="hero-scrim" />
      <div className="hero-content">
        <div className="hero-copy">
          <h1>Life in Amed</h1>
          <p>
            A boutique beach hotel in Lean Village, East Bali, with the ocean at your door.
          </p>
        </div>
        <div className="hero-action" data-hero-intro>
          <Link className="button button-light" href="#rooms" prefetch={false}>
            Find your room
          </Link>
        </div>
      </div>
      <div className="hero-dots" aria-label="Choose a hero photograph">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            className={index === active ? "is-active" : ""}
            aria-label={`Show photograph ${index + 1}: ${slide.alt}`}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </section>
  );
}
