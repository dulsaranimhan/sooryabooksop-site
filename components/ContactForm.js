"use client";

import { useState } from "react";
import { waLink } from "@/lib/site";
import { WhatsappIcon } from "./Icons";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("Product question");
  const [text, setText] = useState("");

  const message = [`Hello Soorya Bookshop! ${topic}.`, text.trim(), name.trim() ? `- ${name.trim()}` : null].filter(Boolean).join("\n");

  return (
    <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
      <h2>Send us a message</h2>
      <label className="field">
        <span>Your name</span>
        <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
      </label>
      <label className="field">
        <span>Topic</span>
        <select value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option>Product question</option>
          <option>Order status</option>
          <option>Printing and copying</option>
          <option>Bulk or school order</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="field">
        <span>Message</span>
        <textarea rows={5} value={text} onChange={(e) => setText(e.target.value)} placeholder="How can we help?" />
      </label>
      <a className="btn btn--whatsapp btn--lg" href={waLink(message)} target="_blank" rel="noopener noreferrer">
        <WhatsappIcon /> Send on WhatsApp
      </a>
      <p className="fine">Your message opens in WhatsApp. Nothing is stored on this website.</p>
    </form>
  );
}
