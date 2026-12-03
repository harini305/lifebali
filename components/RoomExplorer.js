"use client";

import Image from "next/image";
import { rooms } from "@/data/content";

export default function RoomExplorer({ active, onChange, onEnquire }) {
  return (
    <div className="rooms-layout">
      <div className="room-visual" data-reveal>
        <div className="room-photo-stack">
          {rooms.map((room, index) => (
            <div
              className={`room-photo ${index === active ? "is-active" : ""}`}
              key={room.id}
              aria-hidden={index !== active}
            >
              <Image
                src={room.image}
                alt={index === active ? room.alt : ""}
                fill
                sizes="(max-width: 800px) 100vw, 46vw"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="room-content">
        <div className="section-heading">
          <h2>Stay your way</h2>
          <p>Balinese character, modern comforts and the beach just outside.</p>
        </div>
        <div className="room-list" role="list" aria-label="Accommodation choices" data-reveal>
          {rooms.map((room, index) => (
            <div className={`room-row ${index === active ? "is-active" : ""}`} key={room.id} role="listitem">
              <button
                className="room-select"
                type="button"
                aria-pressed={index === active}
                aria-expanded={index === active}
                onClick={() => onChange(index)}
                onMouseEnter={() => onChange(index)}
                onFocus={() => onChange(index)}
              >
                <span>{room.name}</span>
                <span className="room-plus" aria-hidden="true" />
              </button>
              <p className="room-short">{room.short}</p>
              <div className="room-detail" aria-hidden={index !== active}>
                <div>
                  <p>{room.description}</p>
                  <button className="text-link" type="button" onClick={() => onEnquire(room.name)}>
                    Ask about this room
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="room-note">Rates are available on enquiry. Breakfast, tax and service are included in advertised room rates.</p>
      </div>
    </div>
  );
}
