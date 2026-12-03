"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

export default function TextReveals() {
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    let cancelled = false;
    let failsafe;
    const splits = [];
    const animations = [];

    document.fonts.ready.then(() => {
      if (cancelled) return;
      const elements = gsap.utils.toArray([
        ".hero h1",
        ".hero-copy p",
        ".section h2",
        ".section h3",
        ".about-copy > p",
        ".section-heading > p",
        ".contact-copy > p",
      ].join(","));
      elements.forEach((element) => {
        const isHero = Boolean(element.closest(".hero"));
        const split = SplitText.create(element, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (current) => {
            const animation = gsap.from(current.lines, {
              yPercent: 100,
              duration: 0.75,
              stagger: 0.14,
              delay: isHero ? 0.12 : 0,
              ease: "power3.out",
              scrollTrigger: isHero ? undefined : {
                trigger: element,
                start: "top 88%",
                once: true,
              },
            });
            animations.push(animation);
            return animation;
          },
        });
        splits.push(split);
      });

      failsafe = window.setTimeout(() => {
        splits.forEach((split) => {
          const bounds = split.elements[0].getBoundingClientRect();
          if (bounds.top < window.innerHeight && bounds.bottom > 0) {
            gsap.set(split.lines, { yPercent: 0 });
          }
        });
      }, 1800);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(failsafe);
      animations.forEach((animation) => {
        animation.scrollTrigger?.kill();
        animation.kill();
      });
      splits.forEach((split) => split.revert());
    };
  }, []);

  return null;
}
