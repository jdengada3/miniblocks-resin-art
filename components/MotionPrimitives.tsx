"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.96, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageCurtainProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ImageCurtain({ children, delay = 0, className = "" }: ImageCurtainProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.96, scale: 1.03 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxFrame({
  children,
  className = "",
  offset = 24,
}: {
  children: ReactNode;
  className?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="h-full w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

export function ScrollProgressBar() {
  const [mounted, setMounted] = useState(false);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[#B69A65]"
    />
  );
}

const MARQUEE_ITEMS = [
  "More Than a Block — It Is a Memory",
  "Hand-Poured in Vadodara",
  "Preserving Fleeting Moments in Liquid Glass",
  "24k Gold Leaf & Natural Botanicals",
  "One-of-One Bespoke Commissions",
];

export function ExhibitionMarquee() {
  return (
    <div
      aria-label="Studio philosophy"
      className="overflow-hidden border-y border-[#202020]/10 bg-[#E9E1D5]/55 py-4"
    >
      <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((phrase, idx) => (
          <span key={`${phrase}-${idx}`} className="inline-flex items-center gap-10">
            <span className="font-serif text-lg italic tracking-wide text-[#202020] sm:text-xl">
              {phrase}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-[#B69A65]" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
