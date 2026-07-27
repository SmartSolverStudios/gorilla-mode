"use client";

import { motion } from "framer-motion";
import { Dumbbell, Zap } from "lucide-react";
import { GorillaWatermark } from "@/components/GorillaWatermark";
import {
  Badge,
  Checkbox,
  DayIcon,
  ExtraIcon,
  NotesBlock,
  PageChrome,
  PageFooter,
  ProgressBar,
  SectionHeader,
  TimerChip,
} from "@/components/ui";
import type { WorkoutDay } from "@/data/workouts";

export function WorkoutPage({
  day,
  index,
  reduceMotion = false,
}: {
  day: WorkoutDay;
  index: number;
  reduceMotion?: boolean;
}) {
  const progress = ((index + 1) / 5) * 100;

  return (
    <article className="session-panel" data-page={day.pageNumber} id={day.id}>
      <GorillaWatermark opacity={0.08} />

      <div className="page-inner">
        <PageChrome pageNumber={day.pageNumber} />

        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-[20px] border border-orange/30 bg-orange-soft text-orange shadow-[0_0_28px_rgba(255,122,0,0.28)]">
              <DayIcon icon={day.icon} className="h-7 w-7" />
            </span>
            <div>
              <h1 className="text-4xl font-extrabold leading-none tracking-[-0.03em] text-white sm:text-5xl">
                {day.title}
                {day.titleAccent ? (
                  <>
                    {" "}
                    <span className="text-orange">{day.titleAccent}</span>
                  </>
                ) : null}
              </h1>
              <div className="mt-3 w-40">
                <ProgressBar value={progress} />
              </div>
            </div>
          </div>
          <Badge>Session {day.pageNumber}</Badge>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.05fr_1.2fr]">
          <section className="glass-card p-5">
            <SectionHeader
              title="Compound"
              icon={<Dumbbell className="h-4 w-4" />}
            />
            <div className="mb-2 hidden grid-cols-[18px_1.4fr_1fr_1.3fr] gap-3 border-b border-white/10 px-1 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-orange/80 sm:grid">
              <span />
              <span>Oefening</span>
              <span>Set / Reps</span>
              <span>Uitleg</span>
            </div>
            <div className="space-y-1">
              {day.compounds.map((exercise, i) => (
                <motion.div
                  key={exercise.name}
                  initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.35 }}
                  className="grid grid-cols-[18px_1fr] items-start gap-3 border-b border-white/[0.06] px-1 py-3 last:border-b-0 sm:grid-cols-[18px_1.4fr_1fr_1.3fr] sm:items-center"
                >
                  <Checkbox />
                  <div className="sm:contents">
                    <span className="text-base font-bold text-white">
                      {exercise.name}
                    </span>
                    <span className="mt-1 block text-sm font-semibold tabular-nums text-orange sm:mt-0">
                      {exercise.setsReps}
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-text-muted sm:mt-0">
                      {exercise.notes}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="glass-card p-5">
            <SectionHeader
              title="Killer Circuit"
              icon={<Zap className="h-4 w-4" />}
              badge={day.circuit.rounds}
            />
            <div className="grid gap-3 sm:grid-cols-2">
              {day.circuit.items.map((item, i) => (
                <motion.div
                  key={`${item.name}-${i}`}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.03 * i, duration: 0.3 }}
                  className="flex items-start gap-3 rounded-2xl border border-white/8 bg-gradient-to-br from-white/[0.05] to-transparent p-3.5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-orange/35 bg-orange-soft text-[11px] font-extrabold text-orange shadow-[0_0_14px_rgba(255,122,0,0.2)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-bold leading-snug text-white">
                        {item.name}
                        {item.pair ? (
                          <span className="text-orange/90"> + {item.pair}</span>
                        ) : null}
                      </p>
                      {item.badge ? <Badge>{item.badge}</Badge> : null}
                      {item.duration ? <TimerChip value={item.duration} /> : null}
                    </div>
                    {item.note ? (
                      <p className="mt-1.5 text-xs leading-snug text-text-dim">
                        {item.note}
                      </p>
                    ) : null}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </div>

        <section
          className="mt-5 grid gap-3"
          style={{
            gridTemplateColumns: `repeat(auto-fit, minmax(140px, 1fr))`,
          }}
        >
          {day.extras.map((extra) => (
            <div
              key={`${extra.label}-${extra.detail ?? ""}`}
              className="glass-card flex items-center gap-3 px-4 py-3.5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-soft text-orange">
                <ExtraIcon icon={extra.icon} className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-white">
                  {extra.label}
                </span>
                <span className="mt-0.5 block text-xs text-text-muted">
                  {extra.detail ?? "Complete"}
                </span>
              </div>
            </div>
          ))}
        </section>

        {day.hasNotes ? (
          <div className="mt-5">
            <NotesBlock />
          </div>
        ) : null}

        <PageFooter />
      </div>
    </article>
  );
}
