"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const PRODUCTS = [
  {
    id: "carti-vizita",
    title: "Cărți de Vizită",
    images: [
      "https://i.ibb.co/H5VRn8P/Whisk-d407bdb3a40bf8f881c4edb7a941692bdr.png",
      "https://i.ibb.co/JW0rfcCW/Whisk-19600eb15b96e3c8fe24afe603c4ec21dr.png",
      "https://i.ibb.co/B5jnfYsw/Whisk-4394bc62a62c460b4bf428da251cbee2dr.png",
    ],
    description:
      "Tipărim cărți de vizită pe echipamente Xerox, pe cartoane 250–300 g/mp mat sau lucios, tăiere la ghilotinară electronică, plastifiere opțională.",
  },
  {
    id: "mape",
    title: "Mape de Prezentare",
    images: ["https://i.ibb.co/1tyFz4K9/Whisk-ace7ecb4a3c2476b0ba41f9be1ba6833dr.png"],
    description:
      "Mape cu buzunar aplicat sau ștanțat, fante pentru carte de vizită, plastifiere mată sau lucioasă, buton CD la cerere.",
  },
  {
    id: "fluturasi",
    title: "Fluturași / Flyere",
    images: ["https://i.ibb.co/rKW6ngHb/Whisk-ca2b677b5d73e75b182462cdace827fadr.png"],
    description:
      "Metoda de promovare cu cel mai bun raport preț/impact. Rapidă, eficientă, recomandată pentru campanii de distribuție.",
  },
  {
    id: "pliante",
    title: "Pliante",
    images: [
      "https://i.ibb.co/hxXnTW1f/Whisk-0db7e5f81515f1eae4a43f18a3a8c91edr.png",
      "https://i.ibb.co/xkVVF2Y/Whisk-ffebdecf6f7e3b2bfae41f2211e97408dr.png",
    ],
    description:
      "Format A4 bifold sau trifold. Hârtie mată sau lucioasă 80–300 g/mp. Ideal pentru restaurante, clinici, cursuri, agenții.",
  },
  {
    id: "brosuri",
    title: "Broșuri",
    images: [
      "https://i.ibb.co/qLsdnhht/Whisk-60cc07ab21139efbc1a4f7e024551560dr.png",
      "https://i.ibb.co/PvnLZ5ZP/Whisk-a977757ac8d358a81064aaaa721c4ee2dr.png",
      "https://i.ibb.co/ycqC7SN3/Whisk-c8c9a37750831acbcdc411d969c56e1bdr.png",
    ],
    description:
      "A4 sau A5, capsare tip revistă, spiră metalică sau broșare. Hârtie la alegere, echipamente Xerox de producție.",
  },
  {
    id: "carti-reviste",
    title: "Cărți / Reviste",
    images: [
      "https://i.ibb.co/8DDRwcQG/Whisk-5575284e644207e982e44bd45a199358dr.png",
      "https://i.ibb.co/PZ43tFfz/Whisk-535abafaa11bf0d991e4218ba7014db5eg.png",
    ],
    description:
      "Producem cărți și reviste în formate și tiraje diferite, adaptate cerințelor clienților noștri.",
  },
  {
    id: "coprti-cd",
    title: "Coperți CD/DVD",
    images: ["https://i.ibb.co/Z680nG1R/Whisk-2f885f3eb93542a800041b2057ae8617dr.png"],
    description:
      "Coperți personalizate pentru carcase plastic, plicuri personalizate sau mape cu suport pentru CD/DVD, tipar digital Xerox.",
  },
  {
    id: "tricouri",
    title: "Tricouri Personalizate",
    images: ["https://i.ibb.co/Rp7W4mhY/Whisk-fe44d9e87c626db8e3c4a2a9e4412bccdr.png"],
    description:
      "Una din cele mai directe metode de promovare. Indiferent de natura imprimeului, personal sau profesional.",
  },
  {
    id: "calendare",
    title: "Calendare Personalizate",
    images: [
      "https://i.ibb.co/bjDJ2xwr/Whisk-c31a0d3679d75d3801a4d935978b691adr.png",
      "https://i.ibb.co/vxBzKdL5/Whisk-e0b71ef9deafcabb8d443b083dd5bfc4dr.png",
    ],
    description:
      "Atât reclamă inspirată cât și cadou ingenios. Un calendar cu firma dumneavoastră atrage atenția tot anul.",
  },
  {
    id: "caiete",
    title: "Caiete / Bloc Notes",
    images: [
      "https://i.ibb.co/5xTW2Jkh/Whisk-5ab899d008be230ae854914889662baaeg.png",
      "https://i.ibb.co/ymBfCqNg/Whisk-0e0ea064caa2acb916b4702e7ac541c9dr.png",
    ],
    description:
      "Consumabile birou sau materiale promoționale. Tiraje potrivite scopului și bugetului, formate și finisaje diverse.",
  },
  {
    id: "rollup",
    title: "Bannere Roll-Up",
    images: ["https://i.ibb.co/SXPL1xWx/Whisk-1b1779e2fc7f0449f3d4edf942cf5745eg.png"],
    description:
      "Sistem expozițional portabil, ușor de transportat și utilizat. Excelent suport pentru comunicarea brandului la târguri și prezentări.",
  },
  {
    id: "materiale-speciale",
    title: "Materiale Speciale",
    images: [],
    description:
      "La cererea clientului, putem realiza diferite materiale personalizate adaptate oricăror nevoi specifice.",
  },
];

function ProductCard({ product, index }: { product: typeof PRODUCTS[0]; index: number }) {
  const [imgIdx, setImgIdx] = useState(0);
  const hasImages = product.images.length > 0;

  return (
    <motion.article
      className="group bg-white border border-[#E5E5E5] overflow-hidden flex flex-col"
      style={{ borderRadius: "8px" }}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: EASE }}
    >
      {/* Image area */}
      <div className="relative aspect-[4/3] bg-[#FAFAFA] overflow-hidden">
        {hasImages ? (
          <>
            <Image
              src={product.images[imgIdx]}
              alt={product.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            {/* Multiple image dots */}
            {product.images.length > 1 && (
              <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10">
                {product.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setImgIdx(i)}
                    className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                    style={{
                      background: i === imgIdx ? "#C8102E" : "rgba(255,255,255,0.6)",
                      transform: i === imgIdx ? "scale(1.3)" : "scale(1)",
                    }}
                    aria-label={`Imaginea ${i + 1}`}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs uppercase tracking-widest text-[#525252]">La cerere</span>
          </div>
        )}
        {/* Red accent bar on hover */}
        <div
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C8102E] origin-left"
          style={{
            transform: "scaleX(0)",
            transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1)",
          }}
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col gap-2 flex-1">
        <h3 className="font-semibold text-[#0A0A0A] text-base leading-snug group-hover:text-[#C8102E] transition-colors duration-300">
          {product.title}
        </h3>
        <p className="text-sm text-[#525252] leading-relaxed flex-1">
          {product.description}
        </p>
        <a
          href="mailto:contact@transilvaniaprint.ro"
          className="mt-4 text-xs uppercase tracking-widest text-[#C8102E] font-medium hover:gap-2 flex items-center gap-1.5 transition-all duration-300 w-fit"
        >
          Solicită ofertă →
        </a>
      </div>
    </motion.article>
  );
}

export default function ProductsSection() {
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
          <p className="text-xs uppercase tracking-[0.3em] mb-4" style={{ color: "#1E3A5F" }}>
            Produse
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-5xl font-bold text-[#0A0A0A] leading-tight">
              Portofoliu de<br />Produse Tipărite
            </h2>
            <p className="text-base text-[#525252] max-w-xs md:text-right leading-relaxed">
              Fiecare lucrare este diferită. Contactați-ne pentru pachete personalizate la prețuri avantajoase.
            </p>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

        {/* Bottom contact nudge */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <p className="text-sm text-[#525252] mb-4">
            Prețurile variază în funcție de tiraj și specificații. Solicitați o ofertă personalizată.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+40755040688"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0A0A0A] border border-[#0A0A0A] px-6 py-3 hover:bg-[#0A0A0A] hover:text-white"
              style={{ transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)" }}
            >
              0755 040 688
            </a>
            <a
              href="tel:+40768183877"
              className="inline-flex items-center gap-2 text-sm font-medium text-white bg-[#C8102E] px-6 py-3 hover:bg-[#1A1A2E]"
              style={{ transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)" }}
            >
              0768 183 877
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
