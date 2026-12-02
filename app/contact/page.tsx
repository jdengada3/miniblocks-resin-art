import type { Metadata } from "next";
import { Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact & Studio",
  description:
    "Connect directly with resin artist Ruchik Chaudhari via WhatsApp, Instagram, or email for artwork enquiries and custom commissions.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-14 lg:px-12 lg:py-24">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Direct Channels */}
        <div className="lg:col-span-5">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A65]">
              {SITE_CONFIG.studioTitle} Concierge
            </p>
            <h1 className="mt-4 font-serif text-4xl tracking-tight text-[#202020] sm:text-5xl">
              Connect With {SITE_CONFIG.studioTitle}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#5A5751]">
              WhatsApp is the fastest and most personal way to enquire about available artworks,
              request additional studio photographs, or plan a bespoke commission.
            </p>

            <div className="mt-8">
              <WhatsAppButton
                label="Chat Directly on WhatsApp"
                intent="general"
                variant="primary"
              />
            </div>

            <dl className="mt-12 space-y-6 border-t border-[#202020]/10 pt-8 text-sm">
              <div className="flex items-start gap-4">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A65]" aria-hidden="true" />
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-[#5A5751]">WhatsApp</dt>
                  <dd className="mt-1 text-[#202020]">+{SITE_CONFIG.whatsappNumber}</dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A65]" aria-hidden="true" />
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-[#5A5751]">Email</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-[#202020] transition-colors hover:text-[#B69A65]"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A65]" aria-hidden="true" />
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-[#5A5751]">Instagram</dt>
                  <dd className="mt-1">
                    <a
                      href={SITE_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#202020] underline decoration-[#B69A65] underline-offset-4 transition-colors hover:text-[#B69A65]"
                    >
                      @miniblocks.in
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A65]" aria-hidden="true" />
                <div>
                  <dt className="text-xs uppercase tracking-[0.16em] text-[#5A5751]">Studio</dt>
                  <dd className="mt-1 text-[#202020]">{SITE_CONFIG.studioLocation}</dd>
                </div>
              </div>
            </dl>
          </Reveal>
        </div>

        {/* Optional Enquiry Form */}
        <div className="lg:col-span-7">
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </div>
  );
}
