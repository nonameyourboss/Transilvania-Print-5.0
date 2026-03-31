"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const TRUST_BADGES = [
  "Livrare în 24h",
  "Consultanță Gratuită",
  "Peste 500 Clienți",
];

export default function CTA() {
  return (
    <section
      className="relative w-full py-32 px-8 text-center overflow-hidden"
      style={{ background: "linear-gradient(to bottom, #FFFFFF 0%, #F0F4F8 100%)" }}
    >
      {/* ── Decorative circles (depth, no distraction) ── */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 400,
          height: 400,
          border: "1px solid rgba(30,58,95,0.04)",
          right: -200,
          top: "50%",
          transform: "translateY(-50%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 300,
          height: 300,
          border: "1px solid rgba(30,58,95,0.04)",
          left: -150,
          top: "30%",
        }}
        aria-hidden="true"
      />

      {/* ── Content ── */}
      <div className="relative max-w-[900px] mx-auto flex flex-col items-center">

        {/* 1 — Three decorative lines */}
        <div className="flex flex-col items-center gap-[6px]" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              style={{ height: 1.5, background: "#1E3A5F", borderRadius: 1 }}
              initial={{ width: 0 }}
              whileInView={{ width: 40 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: EASE }}
            />
          ))}
        </div>

        {/* 2 — Heading */}
        <div className="mt-8">
          <motion.p
            className="text-5xl font-light leading-tight"
            style={{ color: "#1E3A5F" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            Ai un proiect
          </motion.p>
          <motion.p
            className="text-5xl font-bold leading-tight"
            style={{ color: "#0A0A0A" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.2, duration: 0.8, ease: EASE }}
          >
            în minte?
          </motion.p>
        </div>

        {/* 3 — Subtext */}
        <motion.p
          className="text-lg mt-6 max-w-[500px] leading-relaxed"
          style={{ color: "#525252" }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.4, duration: 0.7, ease: EASE }}
        >
          Transformăm ideile în materiale tipărite de excepție.{" "}
          <span className="font-medium" style={{ color: "#1E3A5F" }}>
            Fără obligații, fără costuri ascunse.
          </span>
        </motion.p>

        {/* 4 — Buttons */}
        <div className="flex flex-wrap gap-4 justify-center mt-10">
          {/* Primary */}
          <motion.div
            className="inline-flex"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            whileHover={{ scale: 1.02, boxShadow: "0 8px 30px rgba(30,58,95,0.2)" }}
            transition={{
              opacity:    { delay: 0.6, duration: 0.6, ease: EASE },
              y:          { delay: 0.6, duration: 0.6, ease: EASE },
              scale:      { duration: 0.3, ease: EASE },
              boxShadow:  { duration: 0.3, ease: EASE },
            }}
          >
            <Link
              href="/contact"
              className="cursor-grow inline-flex items-center px-10 py-4 text-sm uppercase tracking-widest font-medium text-white bg-[#1E3A5F]"
              style={{ transition: "background 0.4s cubic-bezier(0.16,1,0.3,1)" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#2D5F8A")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#1E3A5F")}
            >
              Solicită Ofertă Gratuită
            </Link>
          </motion.div>

          {/* Phone CTA */}
          <motion.div
            className="inline-flex"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            whileHover={{ scale: 1.02 }}
            transition={{
              opacity: { delay: 0.7, duration: 0.6, ease: EASE },
              y:       { delay: 0.7, duration: 0.6, ease: EASE },
              scale:   { duration: 0.3, ease: EASE },
            }}
          >
            <a
              href="tel:+40755040688"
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
              Sună Acum: 0755 040 688
            </a>
          </motion.div>
        </div>

        {/* 5 — Trust badges */}
        <motion.div
          className="flex flex-wrap gap-8 justify-center items-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.8, duration: 0.7, ease: "easeOut" }}
        >
          {TRUST_BADGES.map((badge) => (
            <span key={badge} className="text-sm" style={{ color: "#525252" }}>
              <span className="font-bold" style={{ color: "#1E3A5F" }}>
                ✓
              </span>{" "}
              {badge}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
