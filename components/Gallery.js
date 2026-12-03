"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { galleryImages } from "@/data/content";

export default function Gallery() {
  const root = useRef(null);
  const dialog = useRef(null);
  const [selected, setSelected] = useState(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray(".gallery-item");
        const grid = document.querySelector(".gallery-grid");
        const rotations = [-7, 5, -4, 6, -5, 3];
        const geometry = (index) => {
          const item = items[index];
          const centerX = grid.offsetLeft + grid.offsetWidth / 2;
          const centerY = grid.offsetTop + grid.offsetHeight / 2;
          return {
            x: centerX - (item.offsetLeft + item.offsetWidth / 2) + (index - 2.5) * 6,
            y: centerY - (item.offsetTop + item.offsetHeight / 2) + (index - 2.5) * 4,
          };
        };
        const deckScale = () => window.innerWidth < 700 ? 1.55 : 1.35;
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root.current.closest(".gallery-screen"),
            start: "top bottom",
            end: "top top",
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });
        timeline.fromTo(
          items,
          {
            x: (index) => geometry(index).x,
            y: (index) => geometry(index).y,
            scale: deckScale,
            rotation: (index) => rotations[index],
            zIndex: (index) => items.length - index,
            transformOrigin: "center center",
            clipPath: "inset(7% 7% 7% 7%)",
          },
          {
            x: 0,
            y: 0,
            scale: 1,
            rotation: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1,
            stagger: 0.035,
            ease: "power2.inOut",
          },
          0,
        );
        timeline.fromTo(
          ".gallery-reveal",
          {
            clipPath: (index) => [
              "inset(0% 100% 0% 0%)",
              "inset(100% 0% 0% 0%)",
              "inset(0% 0% 0% 100%)",
            ][index % 3],
            scale: 1.1,
            transformOrigin: "center center",
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            duration: 0.62,
            stagger: 0.045,
            ease: "power2.out",
          },
          0.22,
        );
      });
      return () => media.revert();
    },
    { scope: root },
  );

  useEffect(() => {
    if (selected !== null && !dialog.current.open) dialog.current.showModal();
    if (selected === null && dialog.current.open) dialog.current.close();
  }, [selected]);

  return (
    <div className="gallery-layout" ref={root}>
      <div className="section-heading gallery-heading">
        <h2>A little Life in Amed</h2>
        <p>From slow mornings to the last light over the pool.</p>
      </div>
      <div className="gallery-grid">
        {galleryImages.map((image, index) => (
          <button
            className="gallery-item"
            type="button"
            key={image.src}
            onClick={() => setSelected(index)}
            aria-label={`Open photograph: ${image.caption}`}
          >
            <div className="gallery-reveal">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                loading="lazy"
                sizes="(max-width: 700px) 50vw, 33vw"
              />
            </div>
            <span>{image.caption}</span>
          </button>
        ))}
      </div>
      <dialog
        className="gallery-dialog"
        ref={dialog}
        aria-label={selected !== null ? galleryImages[selected].caption : "Gallery photograph"}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelected(null);
        }}
      >
        {selected !== null && (
          <div className="gallery-dialog-inner">
            <button className="dialog-close" type="button" onClick={() => setSelected(null)}>
              Close
            </button>
            <div className="gallery-dialog-image">
              <Image
                src={galleryImages[selected].src}
                alt={galleryImages[selected].alt}
                fill
                sizes="90vw"
              />
            </div>
            <p>{galleryImages[selected].caption}</p>
          </div>
        )}
      </dialog>
    </div>
  );
}
