"use client";

import Image from "next/image";
import { useState } from "react";
import { experiences } from "@/data/content";

export default function ExperienceBands() {
  const [active, setActive] = useState(0);

  return (
    <div className="experience-layout">
      <div className="section-heading experience-heading">
        <h2>Days shaped by the sea</h2>
        <p>Be as quiet or as curious as you like. There is plenty of Amed to meet.</p>
      </div>
      <div className="experience-panels" data-reveal>
        {experiences.map((experience, index) => (
          <button
            type="button"
            className={`experience-panel ${index === active ? "is-active" : ""}`}
            key={experience.id}
            onClick={() => setActive(index)}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            aria-pressed={index === active}
            aria-label={`Explore ${experience.name}`}
          >
            <Image
              src={experience.image}
              alt=""
              fill
              sizes="(max-width: 700px) 50vw, 35vw"
            />
            <span>{experience.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
