"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, type WhatsAppIntent } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  label: string;
  intent?: WhatsAppIntent;
  artworkName?: string;
  artworkSlug?: string;
  customMessage?: string;
  variant?: "primary" | "secondary" | "outline" | "gold";
  className?: string;
  fullWidth?: boolean;
}

export function WhatsAppButton({
  label,
  intent = "general",
  artworkName,
  artworkSlug,
  customMessage,
  variant = "primary",
  className,
  fullWidth = false,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl({
    intent,
    artworkName,
    artworkSlug,
    customMessage,
  });

  const baseStyles =
    "inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69A65]";

  const variants = {
    primary: "bg-[#202020] text-[#F7F4EE] hover:bg-[#363430]",
    secondary: "bg-[#E9E1D5] text-[#202020] hover:bg-[#ded3c3]",
    outline:
      "border border-[#202020]/30 text-[#202020] hover:border-[#202020] hover:bg-[#202020] hover:text-[#F7F4EE]",
    gold: "bg-[#B69A65] text-[#FFFFFF] hover:bg-[#9E8250]",
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(baseStyles, variants[variant], fullWidth && "w-full", className)}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl({ intent: "general" });

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Mini Blocks on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 border border-[#B69A65]/50 bg-[#202020] px-4 py-3 text-[#F7F4EE] shadow-lg transition-all duration-300 hover:border-[#B69A65] hover:bg-[#2c2b28] sm:bottom-7 sm:right-7"
    >
      <MessageCircle className="h-4 w-4 text-[#B69A65]" aria-hidden="true" />
      <span className="hidden text-[11px] font-medium uppercase tracking-[0.18em] sm:inline">
        WhatsApp Mini Blocks
      </span>
    </a>
  );
}
