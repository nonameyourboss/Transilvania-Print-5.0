"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ─────────────────────────────────────────────────────────────
   Hook: RAF-based count-up, starts after `startDelay` seconds
   ───────────────────────────────────────────────────────────── */
function useCountUp(target: number, duration: number, startDelay: number): number {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const t = setTimeout(() => {
      let start: number | null = null;

      const step = (ts: number) => {
        if (start === null) start = ts;
        const progress = Math.min((ts - start) / (duration * 1000), 1);
        const eased = 1 - Math.pow(1 - progress, 3); // cubic ease-out
        setCount(Math.floor(eased * target));
        if (progress < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          setCount(target);
        }
      };

      rafRef.current = requestAnimationFrame(step);
    }, startDelay * 1000);

    return () => {
      clearTimeout(t);
      cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, startDelay]);

  return count;
}

/* ─────────────────────────────────────────────────────────────
   Stats data
   ───────────────────────────────────────────────────────────── */
const STATS_CFG = [
  { target: 15, suffix: "+",  label: "Ani Experiență",  startDelay: 1.8 },
  { target: 50, suffix: "K+", label: "Lucrări Livrate", startDelay: 1.9 },
  { target: 24, suffix: "h",  label: "Timp de Livrare", startDelay: 2.0 },
];

function HeroStat({
  target,
  suffix,
  label,
  startDelay,
}: {
  target: number;
  suffix: string;
  label: string;
  startDelay: number;
}) {
  const count = useCountUp(target, 2, startDelay);
  return (
    <div>
      <p
        className="text-2xl leading-none tabular-nums"
        style={{ fontWeight: 800, color: "#1E3A5F" }}
      >
        {count}
        {suffix}
      </p>
      <p className="text-xs uppercase tracking-wider mt-1.5" style={{ color: "#525252" }}>
        {label}
      </p>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   Hero
   ═════════════════════════════════════════════════════════════ */
export default function Hero() {
  return (
    <section className="relative bg-white overflow-hidden">
      {/* ── Desktop wrapper: h-screen centered; mobile: normal flow ── */}
      <div className="relative md:h-screen md:flex md:items-center">

        {/* ════════════════ LEFT — text column ════════════════ */}
        <div className="relative z-10 w-full md:w-[55%] pl-8 md:pl-16 pr-8 pt-28 pb-14 md:py-0 flex flex-col">

          {/* Tag */}
          <motion.p
            className="text-xs uppercase tracking-[0.25em] mb-8"
            style={{ color: "#525252" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0, duration: 0.6, ease: "easeOut" }}
          >
            Transilvania Print — Bistrița
          </motion.p>

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.05] text-[#0A0A0A]">
            {/* Line 1 — "Dăm [Forma Potrivită]" */}
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.9, ease: EASE }}
            >
              {"Dăm "}
              {/* Blue span with animated underline */}
              <span className="relative inline-block" style={{ color: "#1E3A5F" }}>
                Forma Potrivită
                <motion.span
                  className="absolute left-0 block"
                  style={{ height: 3, background: "#C8102E", bottom: -5 }}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 1.2, duration: 0.6, ease: EASE }}
                  aria-hidden="true"
                />
              </span>
            </motion.span>

            {/* Line 2 — "Nevoilor Tale." */}
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.9, ease: EASE }}
            >
              Nevoilor Tale.
            </motion.span>
          </h1>

          {/* Subheading */}
          <motion.p
            className="text-xl mt-8 font-light leading-relaxed max-w-[480px]"
            style={{ color: "#525252" }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.7, ease: EASE }}
          >
            De la concept la execuție.{" "}
            <span className="font-medium" style={{ color: "#0A0A0A" }}>
              Fără compromisuri.
            </span>
          </motion.p>

          {/* FOMO badge */}
          <motion.div
            className="mt-6 self-start"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.6, ease: EASE }}
          >
            <div
              className="inline-flex items-center gap-2.5 rounded-full px-4 py-2"
              style={{ backgroundColor: "#F5F5F5" }}
            >
              {/* Pulsing green dot */}
              <span className="relative flex shrink-0 w-2 h-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full w-2 h-2 bg-green-500" />
              </span>
              <span className="text-sm" style={{ color: "#525252" }}>
                12 comenzi în lucru astăzi
              </span>
            </div>
          </motion.div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-8">
            {/* Primary — Solicită Ofertă Gratuită */}
            <motion.div
              className="inline-flex"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02, boxShadow: "0 8px 30px rgba(200,16,46,0.30)" }}
              transition={{
                opacity: { delay: 1.6, duration: 0.6, ease: EASE },
                y:       { delay: 1.6, duration: 0.6, ease: EASE },
                scale:   { duration: 0.3, ease: EASE },
                boxShadow: { duration: 0.3, ease: EASE },
              }}
            >
              <Link
                href="/contact"
                className="cursor-grow inline-flex items-center px-10 py-4 text-sm uppercase tracking-widest font-medium text-white bg-[#C8102E]"
                style={{ transition: "background 0.4s cubic-bezier(0.16,1,0.3,1)" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#a50d24")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#C8102E")}
              >
                Solicită Ofertă Gratuită
              </Link>
            </motion.div>

            {/* Secondary — Vezi Ce Am Realizat */}
            <motion.div
              className="inline-flex"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              transition={{
                opacity: { delay: 1.7, duration: 0.6, ease: EASE },
                y:       { delay: 1.7, duration: 0.6, ease: EASE },
                scale:   { duration: 0.3, ease: EASE },
              }}
            >
              <Link
                href="/portofoliu"
                className="cursor-grow inline-flex items-center px-10 py-4 text-sm uppercase tracking-widest font-medium border-2 border-[#1E3A5F] text-[#1E3A5F]"
                style={{
                  transition:
                    "background 0.4s cubic-bezier(0.16,1,0.3,1), color 0.4s cubic-bezier(0.16,1,0.3,1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#1E3A5F";
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "#1E3A5F";
                }}
              >
                Vezi Ce Am Realizat
              </Link>
            </motion.div>
          </div>

          {/* Stats row */}
          <motion.div
            className="flex items-center gap-6 mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.6, ease: "easeOut" }}
          >
            {STATS_CFG.map((s, i) => (
              <div key={s.label} className="flex items-center gap-6">
                <HeroStat {...s} />
                {i < STATS_CFG.length - 1 && (
                  <div className="w-px h-10 bg-[#E5E5E5]" aria-hidden="true" />
                )}
              </div>
            ))}
          </motion.div>

          {/* Trust line */}
          <motion.p
            className="mt-6 text-xs"
            style={{ color: "rgba(82,82,82,0.55)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.0, duration: 0.7, ease: "easeOut" }}
          >
            Peste 500 de clienți mulțumiți din Bistrița și toată România
          </motion.p>
        </div>

        {/* ════════════ RIGHT — video (desktop, absolute) ════════════ */}
        <motion.div
          className="hidden md:block absolute inset-y-0 right-0 w-[45%]"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 1.4, ease: EASE }}
        >
          {/* Left blend gradient — wider and more opaque */}
          <div
            className="absolute inset-y-0 left-0 z-10 pointer-events-none"
            style={{
              width: 150,
              background:
                "linear-gradient(to right, #ffffff 0%, rgba(255,255,255,0.8) 40%, transparent 100%)",
            }}
            aria-hidden="true"
          />
          <video
            src="/hero-video.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </motion.div>
      </div>

      {/* ════════════ RIGHT — video (mobile, inline below text) ════════════ */}
      <motion.div
        className="block md:hidden w-full aspect-video relative overflow-hidden"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 1.0, ease: EASE }}
      >
        <video
          src="/hero-video.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
        />
      </motion.div>
    </section>
  );
}
