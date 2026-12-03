"use client";

import { useState } from "react";
import { experiences, rooms } from "@/data/content";

const initialForm = {
  name: "",
  checkin: "",
  checkout: "",
  guests: "2",
  message: "",
};

export default function EnquiryForm({ interest, onInterestChange }) {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setStatus("");
  };

  const enquiryText = () => [
    "Hello Life in Amed,",
    "",
    `My name is ${form.name || "a future guest"}. I would like to ask about: ${interest}.`,
    `Arrival: ${form.checkin || "Flexible"}`,
    `Departure: ${form.checkout || "Flexible"}`,
    `Guests: ${form.guests}`,
    form.message ? `Notes: ${form.message}` : "",
    "",
    "Please let me know what is available. Thank you.",
  ].filter(Boolean).join("\n");

  const submit = (event) => {
    event.preventDefault();
    const subject = `Life in Amed enquiry: ${interest}`;
    setStatus("Your email app will open with this enquiry ready to review and send.");
    window.location.href = `mailto:lifereservation@hotmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(enquiryText())}`;
  };

  const copy = () => {
    const textarea = document.createElement("textarea");
    textarea.value = enquiryText();
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    textarea.remove();
    setStatus(copied
      ? "Enquiry copied. You can paste it into an email or WhatsApp message."
      : "Copy is unavailable in this browser. Please use Compose email instead.");
  };

  return (
    <form className="enquiry-form" onSubmit={submit}>
      <div className="field field-full">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" value={form.name} onChange={update} autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="checkin">Arrival</label>
        <input id="checkin" name="checkin" type="date" value={form.checkin} onChange={update} />
      </div>
      <div className="field">
        <label htmlFor="checkout">Departure</label>
        <input id="checkout" name="checkout" type="date" min={form.checkin || undefined} value={form.checkout} onChange={update} />
      </div>
      <div className="field">
        <label htmlFor="guests">Guests</label>
        <input id="guests" name="guests" type="number" min="1" max="20" value={form.guests} onChange={update} />
      </div>
      <div className="field">
        <label htmlFor="interest">I’m asking about</label>
        <select
          id="interest"
          name="interest"
          value={interest}
          onChange={(event) => {
            onInterestChange(event.target.value);
            setStatus("");
          }}
        >
          <option>General stay</option>
          {rooms.map((room) => <option key={room.id}>{room.name}</option>)}
          {experiences.map((experience) => <option key={experience.id}>{experience.name}</option>)}
          <option>Yoga retreat</option>
        </select>
      </div>
      <div className="field field-full">
        <label htmlFor="message">Anything we should know?</label>
        <textarea id="message" name="message" rows="2" value={form.message} onChange={update} placeholder="A transfer, a special diet, or the kind of stay you have in mind" />
      </div>
      <div className="form-actions field-full">
        <button className="button button-primary" type="submit">Compose email</button>
        <button className="text-link" type="button" onClick={copy}>Copy enquiry</button>
      </div>
      <p className="form-status field-full" aria-live="polite">{status || "Nothing is sent automatically. You choose when to send your enquiry."}</p>
    </form>
  );
}
