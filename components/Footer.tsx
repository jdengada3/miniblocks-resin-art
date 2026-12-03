import Link from "next/link";
import { Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#202020]/10 bg-[#E9E1D5]/45 text-[#202020]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12 lg:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand Identity */}
          <div className="md:col-span-5">
            <p className="font-serif text-3xl tracking-tight text-[#202020]">
              {SITE_CONFIG.studioTitle}
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[#B69A65]">
              By {SITE_CONFIG.artistName} — {SITE_CONFIG.tagline}
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#5A5751]">
              Every piece is hand-poured in small batches and finished to archival gallery standards.
              Available for worldwide shipping and bespoke architectural commissions.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#5A5751]">
              Explore
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-[#B69A65]">
                  Gallery Home
                </Link>
              </li>
              <li>
                <Link href="/shop/" className="transition-colors hover:text-[#B69A65]">
                  Artwork Collection
                </Link>
              </li>
              <li>
                <Link href="/custom-orders/" className="transition-colors hover:text-[#B69A65]">
                  Custom Commissions
                </Link>
              </li>
              <li>
                <Link href="/about/" className="transition-colors hover:text-[#B69A65]">
                  About the Artist
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="transition-colors hover:text-[#B69A65]">
                  Contact &amp; Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#5A5751]">
              Studio &amp; Enquiries
            </p>
            <ul className="mt-5 space-y-3.5 text-sm text-[#202020]">
              <li>
                <a
                  href={buildWhatsAppUrl({ intent: "general" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#B69A65]"
                >
                  <MessageCircle className="h-4 w-4 text-[#B69A65]" aria-hidden="true" />
                  <span>WhatsApp Mini Blocks</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#B69A65]"
                >
                  <Mail className="h-4 w-4 text-[#B69A65]" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-[#5A5751]">
                <MapPin className="h-4 w-4 text-[#B69A65]" aria-hidden="true" />
                <span>{SITE_CONFIG.studioLocation}</span>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-5 border-t border-[#202020]/10 pt-6">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#202020] transition-colors hover:text-[#B69A65]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <a
                href={SITE_CONFIG.pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-[0.16em] text-[#202020] transition-colors hover:text-[#B69A65]"
              >
                Pinterest
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-[#202020]/10 pt-10">
          <p className="font-serif text-[clamp(2.75rem,8vw,6.5rem)] leading-none tracking-[-0.03em] text-[#202020]/10 select-none">
            MINI BLOCKS
          </p>
          <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-[#5A5751] sm:flex-row sm:items-center">
            <p>
              &copy; {year} {SITE_CONFIG.studioTitle} by {SITE_CONFIG.artistName}. All rights
              reserved.
            </p>
            <p className="tracking-wide">Handcrafted Original Resin Artworks · Vadodara</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
