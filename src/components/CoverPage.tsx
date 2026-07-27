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
    <article className="session-panel session-panel--cover" data-page="01">
      <GorillaWatermark position="cover" opacity={0.12} />

      <div className="page-inner">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-orange shadow-[0_0_12px_rgba(255,122,0,0.8)]" />
            <span className="text-xs font-bold uppercase tracking-[0.32em] text-text-muted">
              Hybrid Strength
            </span>
          </div>
          <span className="relative text-5xl font-extrabold leading-none text-orange">
            <span className="absolute inset-0 rounded-full bg-orange/30 blur-xl" />
            <span className="relative">01</span>
          </span>
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-center py-6">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.4em] text-orange">
              Performance Program
            </p>
            <h1 className="text-6xl font-extrabold leading-[0.92] tracking-[-0.03em] text-white sm:text-7xl lg:text-8xl">
              GORILLA
              <br />
              <span className="text-orange">MODE</span>
            </h1>
            <p className="mt-6 max-w-md text-xl font-medium leading-snug tracking-wide text-white/90">
              Hybrid Strength Program
            </p>
            <div className="mt-6 h-px w-32 bg-gradient-to-r from-orange via-orange/60 to-transparent" />
          </motion.div>

          <div className="mt-10 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.label}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.12 + index * 0.08, duration: 0.45 }}
                  className="glass-card flex flex-col items-start gap-3 px-4 py-4"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-soft text-orange shadow-[0_0_16px_rgba(255,122,0,0.18)]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-white">
                    {pillar.label}
                  </span>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-[0.24em] text-text-muted">
            <span className="text-orange">Discipline</span>
            <span className="h-1 w-1 rounded-full bg-orange/60" />
            <span>Strength</span>
            <span className="h-1 w-1 rounded-full bg-orange/60" />
            <span>Conditioning</span>
          </div>
        </div>

        <div className="relative z-10 mt-auto pt-8">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-text-dim">
                Built for intensity
              </p>
              <p className="mt-1 text-2xl font-extrabold tracking-wide text-white">
                2026 Edition
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-orange/30 bg-orange-soft px-3.5 py-2">
              <PersonStanding className="h-4 w-4 text-orange" />
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-orange">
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
