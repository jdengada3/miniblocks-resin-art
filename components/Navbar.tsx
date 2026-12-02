"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { SITE_CONFIG } from "@/lib/config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Gallery" },
  { href: "/shop/", label: "Collection" },
  { href: "/custom-orders/", label: "Custom Orders" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#202020]/10 bg-[#F7F4EE]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">
        <Link
          href="/"
          className="group flex flex-col leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B69A65]"
        >
          <span className="font-serif text-xl tracking-[0.04em] text-[#202020] sm:text-2xl">
            {SITE_CONFIG.studioTitle}
          </span>
          <span className="mt-1 text-[10px] uppercase tracking-[0.26em] text-[#5A5751] transition-colors group-hover:text-[#B69A65]">
            By {SITE_CONFIG.artistName}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative py-1 text-xs uppercase tracking-[0.18em] transition-colors",
                isActive(item.href)
                  ? "text-[#202020] font-medium"
                  : "text-[#5A5751] hover:text-[#202020]"
              )}
            >
              {item.label}
              {isActive(item.href) && (
                <span className="absolute bottom-0 left-0 h-px w-full bg-[#B69A65]" />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={buildWhatsAppUrl({ intent: "general" })}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#202020]/25 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#202020] transition-colors hover:border-[#202020] hover:bg-[#202020] hover:text-[#F7F4EE]"
          >
            Enquire
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center text-[#202020] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-[#202020]/10 bg-[#F7F4EE] px-6 py-8 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "font-serif text-2xl tracking-tight transition-colors",
                  isActive(item.href) ? "text-[#202020]" : "text-[#5A5751]"
                )}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={buildWhatsAppUrl({ intent: "general" })}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center bg-[#202020] px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-[#F7F4EE]"
            >
              Enquire on WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
