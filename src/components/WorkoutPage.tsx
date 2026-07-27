"use client";

import { motion } from "framer-motion";
import { Dumbbell, Zap } from "lucide-react";
import { FitPageInner } from "@/components/FitPageInner";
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
  const itemCount = day.circuit.items.length;
  const dense = itemCount > 5;
  const compact = itemCount > 4;

  return (
    <article className="a4-page scale-mobile" data-page={day.pageNumber}>
      <GorillaWatermark opacity={0.09} />

      <FitPageInner>
        <PageChrome pageNumber={day.pageNumber} />

        <div className="mb-2.5 flex items-end justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl border border-orange/30 bg-orange-soft text-orange shadow-[0_0_24px_rgba(255,122,0,0.25)]">
              <DayIcon icon={day.icon} className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-[28px] font-extrabold leading-none tracking-[-0.02em] text-white">
                {day.title}
                {day.titleAccent ? (
                  <>
                    {" "}
                    <span className="text-orange">{day.titleAccent}</span>
                  </>
                ) : null}
              </h1>
              <div className="mt-1.5 w-32">
                <ProgressBar value={progress} />
              </div>
            </div>
          </div>
          <Badge>Session {day.pageNumber}</Badge>
        </div>

        <section className="glass-card mb-2.5 p-3">
          <SectionHeader
            title="Compound"
            icon={<Dumbbell className="h-3.5 w-3.5" />}
          />
          <div className="mb-1 grid grid-cols-[14px_1.35fr_0.95fr_1.35fr] gap-2 border-b border-white/8 px-1 pb-1.5 text-[8px] font-bold uppercase tracking-[0.16em] text-orange/80">
            <span />
            <span>Oefening</span>
            <span>Set / Reps</span>
            <span>Uitleg</span>
          </div>
          <div>
            {day.compounds.map((exercise, i) => (
              <motion.div
                key={exercise.name}
                initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.35 }}
                className="grid grid-cols-[14px_1.35fr_0.95fr_1.35fr] items-center gap-2 border-b border-white/[0.05] px-1 py-1.5 last:border-b-0"
              >
                <Checkbox />
                <span className="text-[11px] font-bold text-white">{exercise.name}</span>
                <span className="text-[10px] font-semibold tabular-nums text-orange">
                  {exercise.setsReps}
                </span>
                <span className="text-[9px] leading-snug text-text-muted">
                  {exercise.notes}
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="glass-card mb-2.5 p-3">
          <SectionHeader
            title="Killer Circuit"
            icon={<Zap className="h-3.5 w-3.5" />}
            badge={day.circuit.rounds}
          />

          {/* Compact numbered list — fits dense days without clipping */}
          <div
            className={`grid gap-1.5 ${dense ? "grid-cols-2" : compact ? "grid-cols-1" : "grid-cols-1"}`}
          >
            {day.circuit.items.map((item, i) => (
              <motion.div
                key={`${item.name}-${i}`}
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.02 * i, duration: 0.28 }}
                className="flex items-start gap-2 rounded-xl border border-white/8 bg-gradient-to-r from-white/[0.04] to-transparent px-2 py-1.5"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-orange/35 bg-orange-soft text-[8px] font-extrabold text-orange">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <p className="text-[11px] font-bold leading-tight text-white">
                      {item.name}
                      {item.pair ? (
                        <span className="font-semibold text-orange/90">
                          {" "}
                          + {item.pair}
                        </span>
                      ) : null}
                    </p>
                    {item.badge ? <Badge>{item.badge}</Badge> : null}
                    {item.duration ? <TimerChip value={item.duration} /> : null}
                  </div>
                  {item.note ? (
                    <p className="mt-0.5 text-[8px] leading-snug text-text-dim">
                      {item.note}
                    </p>
                  ) : null}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section
          className="mb-2 grid gap-1.5"
          style={{
            gridTemplateColumns: `repeat(${Math.min(day.extras.length, 5)}, minmax(0, 1fr))`,
          }}
        >
          {day.extras.map((extra) => (
            <div
              key={`${extra.label}-${extra.detail ?? ""}`}
              className="glass-card flex flex-col items-start gap-1 px-2 py-2"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-orange-soft text-orange">
                <ExtraIcon icon={extra.icon} className="h-3 w-3" />
              </span>
              <span className="text-[8px] font-extrabold uppercase tracking-[0.12em] text-white">
                {extra.label}
              </span>
              {extra.detail ? (
                <span className="text-[8px] leading-snug text-text-muted">
                  {extra.detail}
                </span>
              ) : (
                <span className="text-[8px] text-text-dim">Complete</span>
              )}
            </div>
          ))}
        </section>

        {day.hasNotes ? <NotesBlock /> : <div className="mt-auto" />}

        <PageFooter />
      </FitPageInner>
    </article>
  );
}
