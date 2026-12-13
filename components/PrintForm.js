"use client";

import { useState } from "react";
import { waLink } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { WhatsappIcon } from "./Icons";

export default function PrintForm() {
  const [picked, setPicked] = useState(["Printouts"]);
  const [colour, setColour] = useState("bw");
  const [pages, setPages] = useState("10");
  const [copies, setCopies] = useState("1");
  const [note, setNote] = useState("");

  const toggle = (name) => setPicked((p) => (p.includes(name) ? p.filter((x) => x !== name) : [...p, name]));

  const message = [
    `Hello Soorya Bookshop! I need: ${picked.length ? picked.join(", ") : "a print job"}`,
    `Print: ${colour === "colour" ? "Colour" : "Black and white"}`,
    `Pages: ${pages || 1}`,
    `Copies: ${copies || 1}`,
    note.trim() ? `Notes: ${note.trim()}` : null,
    "I will send my file in this chat.",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="print">
      <fieldset className="print__services">
        <legend>1. Choose services</legend>
        <div className="service-grid">
          {SERVICES.map(([name, text]) => (
            <label key={name} className={`service${picked.includes(name) ? " is-on" : ""}`}>
              <input type="checkbox" checked={picked.includes(name)} onChange={() => toggle(name)} />
              <strong>{name}</strong>
              <span>{text}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="print__form">
        <h2>2. Tell us the details</h2>
        <div className="segmented" role="group" aria-label="Print colour">
          <button type="button" aria-pressed={colour === "bw"} onClick={() => setColour("bw")}>Black and white</button>
          <button type="button" aria-pressed={colour === "colour"} onClick={() => setColour("colour")}>Colour</button>
        </div>
        <div className="field-row">
          <label className="field">
            <span>Pages</span>
            <input type="number" min="1" value={pages} onChange={(e) => setPages(e.target.value)} inputMode="numeric" />
          </label>
          <label className="field">
            <span>Copies</span>
            <input type="number" min="1" value={copies} onChange={(e) => setCopies(e.target.value)} inputMode="numeric" />
          </label>
        </div>
        <label className="field">
          <span>Notes</span>
          <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="A4, double sided, spiral binding, pick up tomorrow" />
        </label>
        <a className="btn btn--whatsapp btn--lg" href={waLink(message)} target="_blank" rel="noopener noreferrer">
          <WhatsappIcon /> Send request on WhatsApp
        </a>
        <p className="fine">The request opens in WhatsApp. Send your file in the same chat and we will confirm the price.</p>
      </div>
    </div>
  );
}
