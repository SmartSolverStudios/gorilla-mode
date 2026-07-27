"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Dumbbell,
  Flame,
  HeartPulse,
  PersonStanding,
} from "lucide-react";
import { GorillaWatermark } from "@/components/GorillaWatermark";
import { PageFooter } from "@/components/ui";

const pillars = [
  { label: "Discipline", icon: Flame },
  { label: "Strength", icon: Dumbbell },
  { label: "Conditioning", icon: HeartPulse },
  { label: "Hybrid", icon: Activity },
];

export function CoverPage({ reduceMotion = false }: { reduceMotion?: boolean }) {
  return (
    <article className="a4-page scale-mobile" data-page="01">
      <GorillaWatermark position="cover" opacity={0.11} />

      <div className="page-inner">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-orange shadow-[0_0_12px_rgba(255,122,0,0.8)]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-text-muted">
              Hybrid Strength
            </span>
          </div>
          <span className="relative text-[42px] font-extrabold leading-none text-orange">
            <span className="absolute inset-0 rounded-full bg-orange/30 blur-xl" />
            <span className="relative">01</span>
          </span>
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-center pb-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.4em] text-orange">
              Performance Program
            </p>
            <h1 className="text-[64px] font-extrabold leading-[0.92] tracking-[-0.03em] text-white">
              GORILLA
              <br />
              <span className="text-orange">MODE</span>
            </h1>
            <p className="mt-5 max-w-[280px] text-[18px] font-medium leading-snug tracking-wide text-white/90">
              Hybrid Strength Program
            </p>
            <div className="mt-6 h-px w-28 bg-gradient-to-r from-orange via-orange/60 to-transparent" />
          </motion.div>

          <div className="mt-10 grid max-w-[340px] grid-cols-2 gap-3">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.label}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.12 + index * 0.08, duration: 0.45 }}
                  className="glass-card flex items-center gap-3 px-3.5 py-3"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-soft text-orange shadow-[0_0_16px_rgba(255,122,0,0.18)]">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                    {pillar.label}
                  </span>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-10 flex items-center gap-6 text-[11px] font-semibold uppercase tracking-[0.24em] text-text-muted">
            <span className="text-orange">Discipline</span>
            <span className="h-1 w-1 rounded-full bg-orange/60" />
            <span>Strength</span>
            <span className="h-1 w-1 rounded-full bg-orange/60" />
            <span>Conditioning</span>
          </div>
        </div>

        <div className="relative z-10 mt-auto">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-text-dim">
                Built for intensity
              </p>
              <p className="mt-1 text-[22px] font-extrabold tracking-wide text-white">
                2026 Edition
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-orange/30 bg-orange-soft px-3 py-1.5">
              <PersonStanding className="h-3.5 w-3.5 text-orange" />
              <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-orange">
                5 Training Days
              </span>
            </div>
          </div>
          <PageFooter />
        </div>
      </div>
    </article>
  );
}
