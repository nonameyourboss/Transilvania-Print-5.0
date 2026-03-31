"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ─────────────────────────────────────────────────────────────
   Hook: count-up via requestAnimationFrame
   ───────────────────────────────────────────────────────────── */
function useCountUp(target: number, duration: number, trigger: boolean): number {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!trigger) return;
    let start: number | null = null;

    const step = (ts: number) => {
      if (start === null) start = ts;
      const elapsed = ts - start;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3); // cubic ease-out
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [trigger, target, duration]);

  return count;
}

/* ─────────────────────────────────────────────────────────────
   Block 2 — individual stat card with count-up
   ───────────────────────────────────────────────────────────── */
const STATS_DATA = [
  { target: 15, suffix: "+",  label: "Ani de Experiență" },
  { target: 50, suffix: "K+", label: "Lucrări Livrate" },
  { target: 24, suffix: "h",  label: "Livrare Rapidă" },
  { target: 40, suffix: "%",  label: "Comenzi în Aceeași Zi" },
];

function StatCard({
  target,
  suffix,
  label,
  delay,
  isLast,
}: {
  target: number;
  suffix: string;
  label: string;
  delay: number;
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const count = useCountUp(target, 2, inView);

  return (
    <motion.div
      ref={ref}
      className="relative flex flex-col items-center justify-center py-14 px-6 text-center"
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.65, delay, ease: EASE }}
    >
      {/* Vertical separator (right side, except last) */}
      {!isLast && (
        <span
          className="absolute right-0 top-1/4 bottom-1/4 w-px hidden md:block"
          style={{ background: "#E5E5E5" }}
          aria-hidden="true"
        />
      )}

      <motion.span
        className="text-7xl font-bold leading-none tabular-nums"
        style={{ color: "#1E3A5F" }}
        whileHover={{ scale: 1.06 }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        {count}
        {suffix}
      </motion.span>

      <p
        className="mt-4 text-sm uppercase tracking-[0.15em]"
        style={{ color: "#525252" }}
      >
        {label}
      </p>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Block 4 — services strip items
   ───────────────────────────────────────────────────────────── */
const STRIP_SERVICES = [
  {
    label: "Print & Publicitate",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="2" width="16" height="11" rx="1" />
        <path d="M8 13H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h4v-5h16v5h4a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-4" />
        <rect x="8" y="19" width="16" height="11" rx="1" />
        <circle cx="26" cy="17" r="1.5" fill="white" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Obiecte Personalizate",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="30 10 30 28 2 28 2 10" />
        <rect x="1" y="6" width="30" height="4" rx="1" />
        <line x1="16" y1="6" x2="16" y2="28" />
        <path d="M16 6S10 1 8 4s2 2 8 2" />
        <path d="M16 6s6-5 8-2-2 2-8 2" />
      </svg>
    ),
  },
  {
    label: "Design Grafic",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 4l8 8-18 18-9 0 0-9z" />
        <line x1="24" y1="8" x2="16" y2="16" />
        <line x1="2" y1="30" x2="5" y2="27" />
      </svg>
    ),
  },
  {
    label: "Producție Publicitară",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="16 2 30 9 16 16 2 9" />
        <polyline points="2 17.5 16 24.5 30 17.5" />
        <polyline points="2 24 16 31 30 24" />
      </svg>
    ),
  },
];

/* ═════════════════════════════════════════════════════════════
   Main component — 5 blocks
   ═════════════════════════════════════════════════════════════ */
export default function AboutSection() {
  return (
    <>
      {/* ══════════════════════════════════════════════════════
          BLOCK 1 — Hero Statement
          ════════════════════════════════════════════════════ */}
      <section className="py-40 px-8 bg-white text-center overflow-hidden">
        <div className="max-w-[900px] mx-auto flex flex-col items-center">

          {/* Animated line */}
          <motion.div
            style={{ height: 2, background: "#1E3A5F", borderRadius: 1 }}
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mb-12"
            aria-hidden="true"
          />

          {/* Heading */}
          <motion.h2
            className="text-5xl md:text-6xl font-bold leading-tight text-[#0A0A0A]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            Povestea din Spatele<br />Fiecărui Print
          </motion.h2>

          {/* Sub-heading */}
          <motion.p
            className="text-xl mt-6 max-w-[600px] leading-relaxed"
            style={{ color: "#525252" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          >
            Din 2009, transformăm ideile în materiale tipărite de excepție.
          </motion.p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          BLOCK 2 — Stats Showcase
          ════════════════════════════════════════════════════ */}
      <section className="py-24 px-8" style={{ backgroundColor: "#FAFAFA" }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {STATS_DATA.map((s, i) => (
              <StatCard
                key={s.label}
                target={s.target}
                suffix={s.suffix}
                label={s.label}
                delay={i * 0.15}
                isLast={i === STATS_DATA.length - 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          BLOCK 3 — Split Content Cinematic
          ════════════════════════════════════════════════════ */}
      <section className="py-32 overflow-hidden bg-white">
        <div className="max-w-[1400px] mx-auto px-8 grid md:grid-cols-2 gap-0 items-center">

          {/* Left — gradient image placeholder */}
          <motion.div
            className="relative aspect-[4/5] overflow-hidden"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(160deg, #1E3A5F 0%, #0A0A0A 100%)" }}
            />
            {/* TP watermark */}
            <span
              className="absolute inset-0 flex items-center justify-center font-bold select-none pointer-events-none"
              style={{
                fontSize: "clamp(8rem, 20vw, 18rem)",
                color: "white",
                opacity: 0.05,
                lineHeight: 1,
                letterSpacing: "-0.05em",
              }}
              aria-hidden="true"
            >
              TP
            </span>
            {/* Subtle noise texture overlay */}
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 60%)" }}
              aria-hidden="true"
            />
            {/* Corner accent */}
            <div
              className="absolute bottom-8 left-8"
              style={{ width: 48, height: 3, background: "#C8102E" }}
              aria-hidden="true"
            />
          </motion.div>

          {/* Right — text */}
          <div className="md:pl-16 pt-12 md:pt-0 flex flex-col gap-0">
            {/* Tag */}
            <motion.p
              className="text-xs uppercase tracking-[0.3em] mb-6"
              style={{ color: "#1E3A5F" }}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              Cine Suntem
            </motion.p>

            {/* Heading */}
            <motion.h3
              className="text-4xl font-bold text-[#0A0A0A] leading-tight mb-8"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.05, ease: EASE }}
            >
              O Echipă Dedicată<br />Calității
            </motion.h3>

            {/* Paragraphs with red left border */}
            <motion.div
              className="border-l-[3px] pl-6 flex flex-col gap-5"
              style={{ borderColor: "#C8102E" }}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            >
              <motion.p
                className="text-lg leading-relaxed"
                style={{ color: "#525252" }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
              >
                Transilvania Print este o agenție de producție publicitară cu o experiență solidă în domeniu. Dispunem de echipamente profesionale cu ajutorul cărora executăm comenzi de o calitate ireproșabilă.
              </motion.p>
              <motion.p
                className="text-lg leading-relaxed"
                style={{ color: "#525252" }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
              >
                Realizăm orice fel de tipărituri: în tiraj mic și mediu cu ajutorul tehnologiei digitale, sau tiraje mari în tipar offset, la prețuri convenabile pentru clienții noștri.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          BLOCK 4 — Services Highlight Strip (dark navy)
          ════════════════════════════════════════════════════ */}
      <section className="py-20 px-8" style={{ backgroundColor: "#1E3A5F" }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {STRIP_SERVICES.map((svc, i) => (
              <motion.div
                key={svc.label}
                className="flex flex-col items-center md:items-start gap-4 group"
                style={{ opacity: 0.7 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 0.7, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: i * 0.12, ease: EASE }}
                whileHover={{ opacity: 1, y: -2 }}
              >
                <div className="transition-transform duration-300">
                  {svc.icon}
                </div>
                <p className="text-sm font-medium text-white text-center md:text-left leading-snug">
                  {svc.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          BLOCK 5 — Quote / CTA Cinematic
          ════════════════════════════════════════════════════ */}
      <section className="py-32 px-8 bg-white overflow-hidden">
        <div className="max-w-[800px] mx-auto relative">

          {/* Decorative quotation mark */}
          <motion.span
            className="absolute -top-6 -left-4 md:-left-12 font-bold leading-none select-none pointer-events-none"
            style={{
              fontSize: "10rem",
              color: "#E5E5E5",
              fontFamily: "Georgia, 'Times New Roman', serif",
              lineHeight: 1,
            }}
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            &ldquo;
          </motion.span>

          {/* Quote text */}
          <motion.blockquote
            className="relative z-10 pt-12"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <p
              className="text-2xl md:text-3xl font-light italic leading-relaxed text-[#0A0A0A]"
            >
              Vă putem ajuta cu realizarea fotografiilor,
              precum și cu prelucrarea lor.
            </p>
          </motion.blockquote>

          {/* Red accent line */}
          <motion.div
            style={{ height: 2, width: 40, background: "#C8102E", borderRadius: 1 }}
            className="mt-10"
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
          />

          {/* Phone */}
          <motion.a
            href="tel:+40755040688"
            className="mt-8 inline-block text-2xl font-bold transition-all duration-300 relative group"
            style={{ color: "#1E3A5F" }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
          >
            0755 040 688
            <span
              className="absolute bottom-0 left-0 w-full h-[2px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
              style={{ background: "#1E3A5F" }}
              aria-hidden="true"
            />
          </motion.a>

          {/* CTA button */}
          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.45, ease: EASE }}
            whileHover={{ scale: 1.02, boxShadow: "0 4px 24px rgba(200,16,46,0.22)" }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center px-10 py-4 text-sm uppercase tracking-widest font-medium text-white bg-[#C8102E]"
              style={{ transition: "background 0.4s cubic-bezier(0.16,1,0.3,1)" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#a50d24")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#C8102E")}
            >
              Solicită o Consultare Gratuită
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
