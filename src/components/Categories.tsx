"use client";

import { motion } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const BLUE = "#1E3A5F";

const CATEGORIES = [
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke={BLUE} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="6" width="28" height="28" rx="2" />
        <line x1="12" y1="14" x2="28" y2="14" />
        <line x1="12" y1="20" x2="22" y2="20" />
        <line x1="12" y1="26" x2="25" y2="26" />
        <circle cx="30" cy="28" r="5" fill="white" stroke={BLUE} />
        <line x1="28" y1="28" x2="32" y2="28" />
        <line x1="30" y1="26" x2="30" y2="30" />
      </svg>
    ),
    title: "Machetare",
    description: "Vă oferim soluții machetare: pliante, cataloage, broșuri, cărți, flyere, postere, mape, cărți de vizită. În plus vă putem ajuta cu realizarea fotografiilor și prelucrarea lor. UN DESIGN POTRIVIT TRANSMITE MESAJUL DORIT.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke={BLUE} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="14" width="30" height="16" rx="2" />
        <path d="M11 14V10a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4" />
        <circle cx="32" cy="20" r="2" fill={BLUE} stroke="none" />
        <line x1="11" y1="24" x2="20" y2="24" />
        <line x1="11" y1="28" x2="16" y2="28" />
      </svg>
    ),
    title: "Print",
    description: "Printăm o gamă largă de produse: fluturași, afișe, meniuri, invitații, mape, diplome, etichete autocolante, foi cu antet, calendare, agende, cărți, reviste. Calitate offset și digital la standarde europene.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke={BLUE} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 8 L32 14 L32 26 L20 32 L8 26 L8 14 Z" />
        <path d="M20 8 L20 32" strokeDasharray="3 2" />
        <path d="M8 14 L32 14" strokeDasharray="3 2" />
      </svg>
    ),
    title: "Obiecte Personalizate",
    description: "Personalizăm tricouri, șepci, sacoșe textile, pixuri, brichete, baloane. Materiale promoționale pentru cele mai diverse nevoi de marketing, adaptate brandului tău.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke={BLUE} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="10" width="26" height="18" rx="1.5" />
        <line x1="13" y1="16" x2="27" y2="16" />
        <line x1="13" y1="21" x2="20" y2="21" />
      </svg>
    ),
    title: "Cărți de Vizită",
    description: "Tipărim cărți de vizită pe tipar digital, folosind cartoane Xerox Colotech mate sau lucioase. Un design simplu, datele esențiale de contact — o carte de vizită care reflectă imaginea companiei tale.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke={BLUE} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 8 h20 l4 6 v18 a2 2 0 0 1-2 2 H8 a2 2 0 0 1-2-2 V10 a2 2 0 0 1 2-2z" />
        <polyline points="30,8 30,14 34,14" />
        <line x1="14" y1="20" x2="26" y2="20" />
        <line x1="14" y1="26" x2="22" y2="26" />
      </svg>
    ),
    title: "Fluturași / Flyere",
    description: "Metoda de promovare cu fluturași sau flyere este cea mai simplă și des întâlnită, iar noi o recomandăm clienților noștri cu încredere. Preț avantajos, impact maxim.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke={BLUE} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 6 h14 l10 10 v18 a2 2 0 0 1-2 2 H8 a2 2 0 0 1-2-2 V8 a2 2 0 0 1 2-2z" />
        <polyline points="22,6 22,16 32,16" />
        <line x1="12" y1="22" x2="24" y2="22" />
        <line x1="12" y1="28" x2="20" y2="28" />
      </svg>
    ),
    title: "Cărți / Reviste",
    description: "Producem cărți și reviste în formate și tiraje diferite, adaptate cerințelor clienților noștri. De la un singur exemplar la tiraje mari, cu calitate constant ridicată.",
  },
];

export default function Categories() {
  return (
    <section className="py-28 px-8 md:px-16" style={{ backgroundColor: "#FAFAFA" }}>
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <p className="text-xs uppercase tracking-[0.3em] mb-4" style={{ color: BLUE }}>
            Ce Facem
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-5xl font-bold text-[#0A0A0A] leading-tight max-w-lg">
              Soluții Complete<br />de Tipărire
            </h2>
            <p className="text-base text-[#525252] max-w-sm md:text-right leading-relaxed">
              De la machetare până la livrare, acoperim fiecare etapă a proiectului tău.
            </p>
          </div>
        </motion.div>

        {/* Grid — gap-px trick for hairline dividers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E5E5E5]">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.title}
              className="relative bg-white p-10 flex flex-col gap-5 group overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: EASE }}
              whileHover={{
                y: -4,
                boxShadow: `inset 0 0 0 2px ${BLUE}, 0 0 30px rgba(30,58,95,0.08)`,
                zIndex: 2,
              }}
            >
              {/* Icon — lift on hover */}
              <motion.div
                className="origin-left"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                {cat.icon}
              </motion.div>

              {/* Text */}
              <div>
                <h3
                  className="text-lg font-bold text-[#0A0A0A] mb-2 transition-colors duration-300"
                  style={{ transition: `color 0.3s ease` }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = BLUE)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#0A0A0A")}
                >
                  {cat.title}
                </h3>
                <p className="text-sm text-[#525252] leading-relaxed">
                  {cat.description}
                </p>
              </div>

              {/* Bottom row with animated arrow */}
              <div className="mt-auto pt-4 border-t border-[#E5E5E5] flex items-center justify-between">
                <span
                  className="text-xs uppercase tracking-widest font-medium opacity-0 group-hover:opacity-100 transition-all duration-300"
                  style={{ color: BLUE }}
                >
                  Aflați mai mult
                </span>
                <motion.span
                  className="text-sm font-medium opacity-0 group-hover:opacity-100"
                  style={{ color: BLUE }}
                  initial={{ x: 0 }}
                  whileHover={{ x: 4 }}
                  animate={{ opacity: 0 }}
                  variants={{
                    rest: { opacity: 0, x: 0 },
                    hover: { opacity: 1, x: 4 },
                  }}
                >
                  →
                </motion.span>
              </div>

              {/* Bottom-right arrow — CSS driven via group-hover */}
              <span
                className="absolute bottom-[22px] right-10 text-sm font-medium opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
                style={{ color: BLUE }}
                aria-hidden="true"
              >
                →
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
