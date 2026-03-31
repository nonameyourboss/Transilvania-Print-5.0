"use client";

import { motion } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ── SVG Icons ────────────────────────────────────────────── */
const IconPin = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1E3A5F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const IconPhone = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1E3A5F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.29h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.95a16 16 0 0 0 6.29 6.29l1.02-.94a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const IconMail = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1E3A5F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const IconGlobe = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1E3A5F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const IconPhoneSmall = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.29h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.95a16 16 0 0 0 6.29 6.29l1.02-.94a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const IconMailSmall = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

/* ── Contact Card ─────────────────────────────────────────── */
interface CardProps {
  delay: number;
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
  special?: boolean;
}

function ContactCard({ delay, icon, label, children, special = false }: CardProps) {
  return (
    <motion.div
      className="p-8 border flex flex-col"
      style={{
        borderColor: "#E5E5E5",
        backgroundColor: "#ffffff",
        transition: "border-color 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s cubic-bezier(0.16,1,0.3,1), background 0.4s cubic-bezier(0.16,1,0.3,1)",
      }}
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: EASE }}
      whileHover={{
        y: -3,
        borderColor: "#1E3A5F",
        boxShadow: "0 4px 20px rgba(30,58,95,0.08)",
        ...(special && { backgroundColor: "rgba(30,58,95,0.02)" }),
      }}
    >
      {icon}
      <p
        className="text-xs uppercase tracking-[0.15em] mt-4"
        style={{ color: "#525252" }}
      >
        {label}
      </p>
      <div className="mt-2">{children}</div>
    </motion.div>
  );
}

/* ── Main Component ───────────────────────────────────────── */
export default function ContactSection() {
  return (
    <section
      className="relative py-32 px-8 md:px-16 overflow-hidden"
      style={{
        background: "linear-gradient(to bottom, #FFFFFF 0%, #F0F4F8 100%)",
      }}
    >
      {/* ── Background decorative ── */}

      {/* Dot grid pattern */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(30,58,95,0.04) 2px, transparent 2px)",
          backgroundSize: "40px 40px",
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.5 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        aria-hidden="true"
      />

      {/* Large circle top-right */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 500,
          height: 500,
          border: "1px solid rgba(30,58,95,0.05)",
          top: -100,
          right: -200,
        }}
        aria-hidden="true"
      />

      {/* Small circle bottom-left */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 300,
          height: 300,
          border: "1px solid rgba(30,58,95,0.03)",
          bottom: 50,
          left: -150,
        }}
        aria-hidden="true"
      />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-[1200px] mx-auto">
        <div className="grid md:grid-cols-[45%_55%] gap-16 items-start">

          {/* ════════════ LEFT COLUMN ════════════ */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            {/* 1 — Tag */}
            <motion.p
              className="text-xs uppercase tracking-[0.3em] font-semibold"
              style={{ color: "#1E3A5F" }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0, duration: 0.6, ease: EASE }}
            >
              Contact
            </motion.p>

            {/* 2 — Heading */}
            <div className="mt-4">
              <motion.p
                className="text-5xl font-bold text-[#0A0A0A] leading-tight"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: 0.1, duration: 0.8, ease: EASE }}
              >
                Hai să Discutăm
              </motion.p>
              <motion.p
                className="text-5xl font-light leading-tight"
                style={{ color: "#1E3A5F" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: 0.2, duration: 0.8, ease: EASE }}
              >
                despre Proiectul Tău
              </motion.p>
            </div>

            {/* 3 — Accent line */}
            <motion.div
              className="mt-6"
              style={{ height: 3, background: "#1E3A5F" }}
              initial={{ width: 0 }}
              whileInView={{ width: 60 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.3, duration: 0.7, ease: EASE }}
              aria-hidden="true"
            />

            {/* 4 — Paragraph */}
            <motion.p
              className="text-lg leading-relaxed mt-6 max-w-[400px]"
              style={{ color: "#525252" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.4, duration: 0.7, ease: EASE }}
            >
              Fiecare lucrare este unică. Contactează-ne și îți vom oferi o soluție personalizată, la prețuri avantajoase.
            </motion.p>

            {/* 5 — Buttons */}
            <motion.div
              className="mt-8 flex flex-col sm:flex-row flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.6, duration: 0.6, ease: EASE }}
            >
              {/* Primary — phone */}
              <motion.a
                href="tel:+40755040688"
                className="inline-flex items-center gap-3 px-8 py-4 text-sm uppercase tracking-widest font-medium text-white"
                style={{
                  backgroundColor: "#1E3A5F",
                  transition: "background 0.4s cubic-bezier(0.16,1,0.3,1)",
                }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(30,58,95,0.25)",
                }}
                transition={{ scale: { duration: 0.3, ease: EASE }, boxShadow: { duration: 0.3, ease: EASE } }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#2D5F8A")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#1E3A5F")}
              >
                <IconPhoneSmall />
                Sună Acum
              </motion.a>

              {/* Secondary — email */}
              <motion.a
                href="mailto:contact@transilvaniaprint.ro"
                className="inline-flex items-center gap-3 px-8 py-4 text-sm uppercase tracking-widest font-medium border-2 border-[#1E3A5F] text-[#1E3A5F]"
                style={{
                  transition: "background 0.4s cubic-bezier(0.16,1,0.3,1), color 0.4s cubic-bezier(0.16,1,0.3,1)",
                }}
                whileHover={{ scale: 1.02 }}
                transition={{ scale: { duration: 0.3, ease: EASE } }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#1E3A5F";
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "#1E3A5F";
                }}
              >
                <IconMailSmall />
                Trimite Email
              </motion.a>
            </motion.div>

            {/* 6 — Program */}
            <motion.div
              className="mt-10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.8, duration: 0.6, ease: "easeOut" }}
            >
              <p className="text-xs uppercase tracking-[0.2em] font-semibold" style={{ color: "#525252" }}>
                Program
              </p>
              <p className="text-sm text-[#0A0A0A] mt-2">Luni - Vineri: 08:00 - 17:00</p>
              <p className="text-sm mt-1" style={{ color: "#525252" }}>Sâmbătă - Duminică: Închis</p>
            </motion.div>
          </motion.div>

          {/* ════════════ RIGHT COLUMN — Cards 2×2 ════════════ */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            {/* Card 1 — Adresă */}
            <ContactCard delay={0} icon={<IconPin />} label="Adresă">
              <p className="text-base text-[#0A0A0A] font-medium">
                Str. Gheorghe Șincai, nr. 26
              </p>
              <p className="text-sm mt-1" style={{ color: "#525252" }}>
                Bistrița-Năsăud, România
              </p>
            </ContactCard>

            {/* Card 2 — Telefon */}
            <ContactCard delay={0.12} icon={<IconPhone />} label="Telefon">
              <a
                href="tel:+40755040688"
                className="text-base text-[#0A0A0A] font-medium block transition-colors duration-300 hover:text-[#1E3A5F]"
              >
                0755 040 688
              </a>
              <a
                href="tel:+40768183877"
                className="text-sm mt-1 block transition-colors duration-300 hover:text-[#1E3A5F]"
                style={{ color: "#525252" }}
              >
                0768 183 877
              </a>
            </ContactCard>

            {/* Card 3 — Email */}
            <ContactCard delay={0.24} icon={<IconMail />} label="Email">
              <a
                href="mailto:contact@transilvaniaprint.ro"
                className="text-base text-[#0A0A0A] font-medium break-all transition-colors duration-300 hover:text-[#1E3A5F]"
              >
                contact@transilvaniaprint.ro
              </a>
            </ContactCard>

            {/* Card 4 — Locație */}
            <ContactCard delay={0.36} icon={<IconGlobe />} label="Locație" special>
              <p className="text-base text-[#0A0A0A] font-medium">
                Bistrița, Bistrița-Năsăud
              </p>
              <p className="text-sm mt-1" style={{ color: "#525252" }}>
                Transilvania, România
              </p>
            </ContactCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
