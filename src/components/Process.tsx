"use client";

import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const BLUE = "#1E3A5F";

const STEPS = [
  { number: 1, title: "Consultare", description: "Discutăm cerințele proiectului tău" },
  { number: 2, title: "Design",     description: "Creăm și validăm machetele" },
  { number: 3, title: "Producție",  description: "Imprimăm cu echipamente de ultimă generație" },
  { number: 4, title: "Livrare",    description: "Livrăm rapid în toată România" },
];

/** Animates from 0 → target and formats as 2-digit string */
function CountingNumber({ target, trigger }: { target: number; trigger: boolean }) {
  const count = useMotionValue(0);
  const display = useTransform(count, (v) => String(Math.round(v)).padStart(2, "0"));

  useEffect(() => {
    if (trigger) {
      animate(count, target, { duration: 1.4, ease: "easeOut" });
    }
  }, [trigger, target, count]);

  return <motion.span>{display}</motion.span>;
}

function Step({ step, index }: { step: typeof STEPS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <motion.div
      ref={ref}
      className="relative flex flex-col"
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: EASE }}
    >
      {/* Number watermark — counts up */}
      <span
        className="text-8xl font-bold leading-none select-none tabular-nums"
        style={{ color: "#E5E5E5" }}
        aria-hidden="true"
      >
        <CountingNumber target={step.number} trigger={inView} />
      </span>

      {/* Content overlapping number */}
      <div className="-mt-8 pl-1">
        <h3 className="text-xl font-semibold text-[#0A0A0A] mb-2">
          {step.title}
        </h3>
        <p className="text-sm text-[#525252] leading-relaxed">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Process() {
  return (
    <section className="py-32 px-8 md:px-16 bg-white">
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <p className="text-xs uppercase tracking-[0.3em] mb-4" style={{ color: BLUE }}>
            Cum Lucrăm
          </p>
          <h2 className="text-5xl font-bold text-[#0A0A0A] leading-tight">
            De la Idee la Realitate
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div
            className="absolute top-[2.6rem] left-0 right-0 h-px hidden md:block"
            style={{ backgroundColor: "#E5E5E5" }}
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
            {STEPS.map((step, i) => (
              <Step key={step.number} step={step} index={i} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
