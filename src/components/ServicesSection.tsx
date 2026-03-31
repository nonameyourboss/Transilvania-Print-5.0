"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const SERVICES = [
  {
    id: "tipar-digital",
    title: "Tipar Digital Alb-Negru și Color",
    image: "https://i.ibb.co/DfHq5RWW/Whisk-e83186338241837b49944fbe2ea92a86dr.png",
    short: "Format maxim SRA3+, echipamente XEROX, de la 1 la mii de exemplare.",
    body: `Transilvania Print oferă serviciul de tipar digital alb-negru și color pe o gamă variată de suporturi: hârtie și carton (80–300 g/mp), format maxim 485×330 mm (SRA3+). Asigurăm calitate ridicată folosind echipamente XEROX, care oferă și viteză în execuție. Un alt avantaj îl constituie tirajul variat: de la un singur exemplar la câteva mii.`,
    details: [
      "Formate: A6, A5, A4, A3, SRA3 sau atipice max. 485×330 mm",
      "Hârtie necretată: 80–300 g/mp",
      "Hârtie dublu cretată mată: 90–300 g/mp",
      "Hârtie dublu cretată lucioasă: 115–350 g/mp",
      "Hârtie autocolantă, Autocolant PVC A3",
      "Cartoane speciale, Digiboard, Fun-Flip, Never Tear",
      "Finisare: plastifiere, legare spiră, broșare, biguire, ghilotinare",
    ],
  },
  {
    id: "copiere",
    title: "Copiere Alb-Negru și Color",
    image: null,
    short: "Servicii de copiere la prețuri avantajoase, echipamente Xerox.",
    body: `Transilvania Print oferă servicii de Copiere Color la prețuri avantajoase și în condiții de înaltă calitate. Indiferent de volumul de copiere, echipa noastră vă stă la dispoziție cu servicii profesionale. Folosim echipamente digitale Xerox capabile să copieze cantități mari de documente într-un timp foarte scurt.`,
    details: [
      "Copiere color și alb-negru",
      "Echipamente digitale Xerox de înaltă performanță",
      "Volume mari în timp scurt",
      "Procesare manuală disponibilă la cerere",
    ],
  },
  {
    id: "scanare",
    title: "Scanare Color și Alb-Negru",
    image: null,
    short: "Digitalizare documente în format PDF, JPEG sau TIFF.",
    body: `Serviciul de scanare reprezintă preluarea imaginilor de pe documentele originale și trecerea lor în format electronic (PDF, JPEG, TIFF). Fișierele sunt organizate reconstituind arhiva originală sau pe baza instrucțiunilor clientului. Avantajele sunt evidente: economie de spațiu și hârtie, plus eficiență — cu un simplu „search" găsiți documentul dorit.`,
    details: [
      "Formate de ieșire: PDF, JPEG, TIFF",
      "Organizare în foldere conform instrucțiunilor",
      "Cantități mari în timp scurt",
      "Confidențialitate garantată contractual",
    ],
  },
  {
    id: "legare-spirala",
    title: "Legare cu Spirală",
    image: "https://i.ibb.co/ZC9DnVT/Whisk-9e004f845aa08aa81604ab6b53c0a9dfdr.png",
    short: "Spiră plastic sau metalică, diverse culori și grosimi.",
    body: `Transilvania Print oferă servicii de legare cu spirală de diverse culori și grosimi. Oferim două tipuri de legare: cu spiră de plastic sau spiră metalică. Puteți alege tipul coperților dintr-o gamă variată de materiale și culori sau puteți opta pentru o copertă transparentă.`,
    details: [
      "Spirale plastic și metalice în diverse culori și mărimi",
      "Maxim 480 pagini (80 g/mp)",
      "Deschidere peste 180°",
      "Posibilitate adăugare/scoatere pagini după îndosariere",
      "Coperți diverse materiale sau transparente",
    ],
  },
  {
    id: "brosare",
    title: "Broșare",
    image: "https://i.ibb.co/zT9gg2LY/Whisk-39ee04011e9dc1784e94a3d589ba9df6dr.png",
    short: "Broșare cu termoclei, 10–500 coli, pentru cărți și cataloage.",
    body: `Broșarea reprezintă operațiunea prin care coperta unei cărți este atașată la blocul de carte. Punem la dispoziție serviciul de broșare realizat cu echipament semiautomat cu termoclei. Putem lega prin broșare documente între 10 și 500 de coli. Folosit pentru broșare cărți, reviste, manuale, cataloage de produse și servicii.`,
    details: [],
  },
  {
    id: "plastifiere",
    title: "Plastifiere / Laminare",
    image: null,
    short: "Laminare mată sau lucioasă, format A4 și A3.",
    body: `Laminarea reprezintă acoperirea documentelor cu un strat de plastic protector, aplicat la cald pe una sau ambele fețe. Ideală pentru documente folosite intens sau expuse la UV. Puteți alege între laminare lucioasă și laminare mată — ambele conferă un aspect impecabil și rezistență în timp.`,
    details: [
      "Plastifiere mată și lucioasă",
      "Format A4, A3 sau mai mic",
      "Plastifiere față sau față+verso",
      "Rezistență sporită la factori externi",
    ],
  },
  {
    id: "infoliere",
    title: "Înfoliere",
    image: null,
    short: "Servicii de înfoliere la cele mai bune prețuri.",
    body: `Transilvania Print oferă servicii de înfoliere la cele mai bune prețuri, în cel mai scurt timp și la cele mai înalte standarde de calitate.`,
    details: [],
  },
  {
    id: "personalizare-cd",
    title: "Personalizare CD/DVD",
    image: "https://i.ibb.co/Pz14tJWG/Whisk-82af8ee76212daf87b14caac18be6f19dr.png",
    short: "Printare inkjet direct pe suprafața CD-ului, full color.",
    body: `Transilvania Print oferă servicii de printare direct pe suprafața de plastic a CD-ului. Personalizarea se face inkjet la calitate excelentă și rezoluție ridicată full color. Adăugați culoare prezentărilor dumneavoastră!`,
    details: [],
  },
  {
    id: "date-variabile",
    title: "Tipărire Date Variabile",
    image: "https://i.ibb.co/LXGbc1Wj/Whisk-f2996fae67936feb814465926c3b013bdr.png",
    short: "Personalizare individuală pentru fiecare exemplar tipărit.",
    body: `Oferim clienților noștri servicii de imprimare cu date variabile atât pentru lucrări de tipar complete, cât și pentru personalizarea lucrărilor pretipărite. Fiecare exemplar poate conține informații unice — numele, adresa sau codul fiecărui destinatar.`,
    details: [],
  },
  {
    id: "web-design",
    title: "Web Design",
    image: "https://i.ibb.co/cXyHd0hV/Whisk-0bf9e8cf4a06b1d8afb47c3e8d9d167fdr.png",
    short: "Site-uri de prezentare, magazine online, design responsive.",
    body: `Asigurăm servicii de web design și re-design pentru site-uri de prezentare, magazine online, portaluri și bloguri. Designul este adaptat cerințelor fiecărui client, cu grafică unică și profesionistă. Design responsive pentru toate tipurile de ecrane — desktop și mobile. Tehnologii: HTML5, CSS3, PHP, MySQL, WordPress, OpenCart, Magento.`,
    details: [
      "Site-uri de prezentare și magazine online",
      "Design responsive pentru toate dispozitivele",
      "Administrare website la cerere",
      "Optimizare SEO și promovare online",
      "Platforme: WordPress, Joomla, OpenCart, Magento, Prestashop",
    ],
  },
];

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        transform: open ? "rotate(180deg)" : "rotate(0deg)",
        transition: "transform 0.35s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      <polyline points="5 8 10 13 15 8" />
    </svg>
  );
}

export default function ServicesSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className="py-28 px-8 md:px-16 bg-white">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <p className="text-xs uppercase tracking-[0.3em] mb-4" style={{ color: "#1E3A5F" }}>
            Servicii
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-5xl font-bold text-[#0A0A0A] leading-tight">
              Tipar la Standarde<br />Europene
            </h2>
            <p className="text-base text-[#525252] max-w-xs md:text-right leading-relaxed">
              Contactați-ne la{" "}
              <a href="tel:+40755040688" className="text-[#C8102E] font-medium hover:underline">
                0755 040 688
              </a>{" "}
              pentru o ofertă personalizată.
            </p>
          </div>
        </motion.div>

        {/* Accordion */}
        <div className="divide-y divide-[#E5E5E5]">
          {SERVICES.map((svc, i) => {
            const isOpen = openId === svc.id;
            return (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: i * 0.04, ease: EASE }}
              >
                {/* Accordion header */}
                <button
                  onClick={() => setOpenId(isOpen ? null : svc.id)}
                  className="w-full flex items-center justify-between py-6 text-left group"
                >
                  <div className="flex items-center gap-6">
                    <span
                      className="text-xs font-mono tabular-nums"
                      style={{ color: "#C8102E", minWidth: "2ch" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-[#0A0A0A] group-hover:text-[#1E3A5F] transition-colors duration-300">
                        {svc.title}
                      </h3>
                      <p className="text-sm text-[#525252] mt-0.5">{svc.short}</p>
                    </div>
                  </div>
                  <span className="text-[#525252] ml-4 shrink-0">
                    <ChevronIcon open={isOpen} />
                  </span>
                </button>

                {/* Accordion body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 grid md:grid-cols-2 gap-10 items-start">
                        <div>
                          <p className="text-[#525252] leading-relaxed text-base mb-6">
                            {svc.body}
                          </p>
                          {svc.details.length > 0 && (
                            <ul className="space-y-2">
                              {svc.details.map((d) => (
                                <li key={d} className="flex items-start gap-3 text-sm text-[#525252]">
                                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C8102E] shrink-0" />
                                  {d}
                                </li>
                              ))}
                            </ul>
                          )}
                          <a
                            href="mailto:contact@transilvaniaprint.ro"
                            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#C8102E] hover:gap-3 transition-all duration-300"
                          >
                            Solicită ofertă →
                          </a>
                        </div>
                        {svc.image && (
                          <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-[#FAFAFA]">
                            <Image
                              src={svc.image}
                              alt={svc.title}
                              fill
                              className="object-cover"
                              sizes="(max-width: 768px) 100vw, 50vw"
                            />
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
