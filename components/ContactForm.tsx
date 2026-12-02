"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [enquiryType, setEnquiryType] = useState("Artwork Availability");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const composed = [
      `Hello Ruchik!`,
      `Name: ${name || "Gallery Visitor"}`,
      email ? `Email: ${email}` : null,
      `Enquiry: ${enquiryType}`,
      `Message: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    const url = buildWhatsAppUrl({ customMessage: composed });
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 border border-[#202020]/10 bg-[#FFFFFF] p-8 sm:p-10">
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#B69A65]">
          Optional Enquiry Form
        </p>
        <h2 className="mt-2 font-serif text-3xl text-[#202020]">Send a Studio Note</h2>
        <p className="mt-2 text-sm text-[#5A5751]">
          Submitting this form prepares your enquiry and opens WhatsApp directly so you receive a
          prompt personal response.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs uppercase tracking-[0.14em] text-[#5A5751]">
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="mt-2 w-full border border-[#202020]/20 bg-[#F7F4EE]/50 px-4 py-3 text-sm text-[#202020] focus:border-[#B69A65] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-xs uppercase tracking-[0.14em] text-[#5A5751]">
            Email (Optional)
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-2 w-full border border-[#202020]/20 bg-[#F7F4EE]/50 px-4 py-3 text-sm text-[#202020] focus:border-[#B69A65] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-type" className="block text-xs uppercase tracking-[0.14em] text-[#5A5751]">
          Subject
        </label>
        <select
          id="contact-type"
          value={enquiryType}
          onChange={(e) => setEnquiryType(e.target.value)}
          className="mt-2 w-full border border-[#202020]/20 bg-[#F7F4EE]/50 px-4 py-3 text-sm text-[#202020] focus:border-[#B69A65] focus:outline-none"
        >
          <option value="Artwork Availability">Artwork Availability &amp; Pricing</option>
          <option value="Custom Commission">Custom Resin Commission</option>
          <option value="Interior Trade / Architect">Interior Designer / Trade Enquiry</option>
          <option value="Shipping & Care">Shipping &amp; Care Question</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs uppercase tracking-[0.14em] text-[#5A5751]">
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about the artwork, wall dimensions, or colors you have in mind..."
          className="mt-2 w-full border border-[#202020]/20 bg-[#F7F4EE]/50 px-4 py-3 text-sm text-[#202020] focus:border-[#B69A65] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2.5 bg-[#202020] px-6 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#F7F4EE] transition-colors hover:bg-[#383632]"
      >
        <Send className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Continue to WhatsApp</span>
      </button>

      {submitted && (
        <p className="text-xs text-[#5A5751]">
          WhatsApp has been opened in a new tab with your prepared message.
        </p>
      )}
    </form>
  );
}
