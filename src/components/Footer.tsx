"use client";

import Link from "next/link";

const QUICK_LINKS = [
  { href: "/", label: "Acasă" },
  { href: "/servicii", label: "Servicii" },
  { href: "/portofoliu", label: "Portofoliu" },
  { href: "/contact", label: "Contact" },
];

const SERVICES = [
  "Tipar Digital Color",
  "Copiere & Scanare",
  "Legare cu Spirală",
  "Broșare & Laminare",
  "Cărți de Vizită",
  "Web Design",
];

const SOCIALS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/transilvaniaprint",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://web.facebook.com/transilvaniaprint",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/watch?v=6Q-9FMMiYTQ",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer
      className="pt-16 pb-8 px-8 md:px-16"
      style={{ backgroundColor: "#F7F9FB" }}
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">

          {/* Col 1 — Brand */}
          <div className="flex flex-col">
            {/* Text logo */}
            <Link href="/" aria-label="Transilvania Print" className="inline-block">
              <p className="text-lg font-bold tracking-tight text-[#0A0A0A] leading-none">
                TRANSILVANIA
              </p>
              <p
                className="text-lg font-light leading-none mt-0.5"
                style={{ color: "#1E3A5F", letterSpacing: "0.2em" }}
              >
                PRINT
              </p>
              {/* Red underline brand mark */}
              <div
                className="mt-3"
                style={{ width: 40, height: 2, backgroundColor: "#C8102E" }}
              />
            </Link>

            <p
              className="text-sm leading-relaxed mt-5"
              style={{ color: "#525252" }}
            >
              Tipografie profesională în Bistrița. Print digital și offset la standarde europene, cu livrare în 24h.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3 mt-6">
              {SOCIALS.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-300"
                  style={{
                    borderColor: "#E5E5E5",
                    color: "#525252",
                    backgroundColor: "transparent",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#1E3A5F";
                    e.currentTarget.style.color = "#1E3A5F";
                    e.currentTarget.style.backgroundColor = "#F0F4F8";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#E5E5E5";
                    e.currentTarget.style.color = "#525252";
                    e.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Navigare */}
          <div className="flex flex-col gap-3">
            <p
              className="text-xs uppercase tracking-[0.2em] mb-2"
              style={{ color: "#1E3A5F" }}
            >
              Navigare
            </p>
            {QUICK_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-sm transition-all duration-300 inline-flex items-center gap-1 group"
                style={{ color: "#525252" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#1E3A5F";
                  e.currentTarget.style.transform = "translateX(4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#525252";
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Col 3 — Servicii */}
          <div className="flex flex-col gap-3">
            <p
              className="text-xs uppercase tracking-[0.2em] mb-2"
              style={{ color: "#1E3A5F" }}
            >
              Servicii
            </p>
            {SERVICES.map((service) => (
              <span
                key={service}
                className="text-sm"
                style={{ color: "#525252" }}
              >
                {service}
              </span>
            ))}
          </div>

          {/* Col 4 — Contact */}
          <div className="flex flex-col gap-3">
            <p
              className="text-xs uppercase tracking-[0.2em] mb-2"
              style={{ color: "#1E3A5F" }}
            >
              Contact
            </p>
            <span className="text-sm leading-relaxed" style={{ color: "#525252" }}>
              Str. Gheorghe Șincai, nr. 26<br />Bistrița-Năsăud, România
            </span>
            <a
              href="tel:+40755040688"
              className="text-sm transition-all duration-300"
              style={{ color: "#525252" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#1E3A5F")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#525252")}
            >
              0755 040 688
            </a>
            <a
              href="tel:+40768183877"
              className="text-sm transition-all duration-300"
              style={{ color: "#525252" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#1E3A5F")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#525252")}
            >
              0768 183 877
            </a>
            <a
              href="mailto:contact@transilvaniaprint.ro"
              className="text-sm transition-all duration-300"
              style={{ color: "#525252" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#1E3A5F")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#525252")}
            >
              contact@transilvaniaprint.ro
            </a>
          </div>
        </div>

        {/* Copyright bar */}
        <div
          className="mt-16 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2"
          style={{ borderTop: "1px solid #E5E5E5" }}
        >
          <p className="text-sm" style={{ color: "#A0A0A0" }}>
            © 2025 Transilvania Print. Toate drepturile rezervate.
          </p>
          <p className="text-xs" style={{ color: "#C0C0C0" }}>
            Bistrița, România
          </p>
        </div>
      </div>
    </footer>
  );
}
