"use client";

import Link from "next/link";
import Image from "next/image";
import { useScroll, useMotionValueEvent, motion } from "framer-motion";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/servicii",   label: "Servicii" },
  { href: "/portofoliu", label: "Portofoliu" },
  { href: "/despre",     label: "Despre" },
  { href: "/contact",    label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 50);
  });

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 h-20"
      animate={{
        backgroundColor: scrolled ? "#ffffff" : "rgba(255,255,255,0)",
        boxShadow: scrolled
          ? "0 1px 8px 0 rgba(0,0,0,0.07), 0 1px 2px -1px rgba(0,0,0,0.05)"
          : "none",
      }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
    >
      <div className="h-full flex items-center justify-between px-8 lg:px-16 max-w-[1600px] mx-auto">

        {/* ── Logo ── */}
        <Link href="/" className="flex flex-col items-start gap-0" aria-label="Transilvania Print — acasă">
          <Image
            src="https://i.ibb.co/xy1R2YY/Whisk-e8cc41f19ce4a66ad3e4c3f976a25140dr-removebg-preview.png"
            alt="Transilvania Print"
            width={180}
            height={56}
            priority
            className="h-12 w-auto object-contain"
          />
          {/* Red brand-mark line */}
          <span
            className="block mt-[3px]"
            style={{ width: 40, height: 3, background: "#C8102E", borderRadius: 0 }}
            aria-hidden="true"
          />
        </Link>

        {/* ── Nav links ── */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="relative group text-sm font-medium text-[#0A0A0A] hover:text-[#1E3A5F] transition-colors duration-300 py-1"
            >
              {label}
              {/* Animated underline — slides in from left */}
              <span
                className="absolute bottom-0 left-0 w-full bg-[#1E3A5F] origin-left"
                style={{
                  height: "1.5px",
                  transform: "scaleX(0)",
                  transition: "transform 0.35s cubic-bezier(0.16,1,0.3,1)",
                }}
                aria-hidden="true"
              />
            </Link>
          ))}
        </nav>

        {/* ── CTA button ── */}
        <motion.div
          whileHover={{
            scale: 1.02,
            boxShadow: "0 4px 20px rgba(200,16,46,0.25)",
          }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="hidden md:block"
        >
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3 text-xs uppercase tracking-widest font-medium text-white bg-[#C8102E]"
            style={{ transition: "background 0.4s cubic-bezier(0.16,1,0.3,1)" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#a50d24")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#C8102E")}
          >
            Solicită Ofertă
          </Link>
        </motion.div>

        {/* ── Mobile hamburger ── */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2"
          aria-label="Deschide meniul"
        >
          <span className="block w-6 h-px bg-[#0A0A0A]" />
          <span className="block w-6 h-px bg-[#0A0A0A]" />
          <span className="block w-4 h-px bg-[#0A0A0A]" />
        </button>
      </div>

      {/* CSS-only underline hover — injected via style tag for :hover pseudo */}
      <style>{`
        nav a:hover > span { transform: scaleX(1) !important; }
      `}</style>
    </motion.header>
  );
}
