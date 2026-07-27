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
  const dense = day.circuit.items.length > 5;

  return (
    <article className="a4-page scale-mobile" data-page={day.pageNumber}>
      <GorillaWatermark opacity={0.09} />

      <div className="page-inner">
        <PageChrome pageNumber={day.pageNumber} />

        <div className="mb-3.5 flex items-end justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-orange/30 bg-orange-soft text-orange shadow-[0_0_24px_rgba(255,122,0,0.25)]">
              <DayIcon icon={day.icon} className="h-6 w-6" />
            </span>
            <div>
              <h1 className="text-[32px] font-extrabold leading-none tracking-[-0.02em] text-white">
                {day.title}
                {day.titleAccent ? (
                  <>
                    {" "}
                    <span className="text-orange">{day.titleAccent}</span>
                  </>
                ) : null}
              </h1>
              <div className="mt-2 w-36">
                <ProgressBar value={progress} />
              </div>
            </div>
          </div>
          <Badge>Session {day.pageNumber}</Badge>
        </div>

        <section className="glass-card mb-3 p-3.5">
          <SectionHeader
            title="Compound"
            icon={<Dumbbell className="h-4 w-4" />}
          />
          <div className="mb-1.5 grid grid-cols-[16px_1.35fr_0.95fr_1.35fr] gap-2 border-b border-white/8 px-1 pb-2 text-[8px] font-bold uppercase tracking-[0.18em] text-orange/80">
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
                className="grid grid-cols-[16px_1.35fr_0.95fr_1.35fr] items-center gap-2 border-b border-white/[0.05] px-1 py-2.5 last:border-b-0"
              >
                <Checkbox />
                <span className="text-[12px] font-bold text-white">{exercise.name}</span>
                <span className="text-[11px] font-semibold tabular-nums text-orange">
                  {exercise.setsReps}
                </span>
                <span className="text-[10px] leading-snug text-text-muted">
                  {exercise.notes}
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="glass-card mb-3 p-3.5">
          <SectionHeader
            title="Killer Circuit"
            icon={<Zap className="h-4 w-4" />}
            badge={day.circuit.rounds}
          />

          <div className={`grid gap-1.5 ${dense ? "grid-cols-4" : "grid-cols-3"}`}>
            {day.circuit.items.map((item, i) => (
              <motion.div
                key={`${item.name}-${i}`}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.03 * i, duration: 0.3 }}
                className={`relative rounded-2xl border border-white/8 bg-gradient-to-b from-white/[0.05] to-transparent ${dense ? "px-2 py-2" : "px-2.5 py-2.5"}`}
              >
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-orange/35 bg-orange-soft text-[9px] font-extrabold text-orange shadow-[0_0_14px_rgba(255,122,0,0.2)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.duration ? <TimerChip value={item.duration} /> : null}
                </div>
                <p
                  className={`${dense ? "text-[10px]" : "text-[11px]"} font-bold leading-tight text-white`}
                >
                  {item.name}
                </p>
                {item.pair ? (
                  <p className="mt-0.5 text-[8px] font-semibold text-orange/90">
                    + {item.pair}
                  </p>
                ) : null}
                {item.badge ? (
                  <div className="mt-1">
                    <Badge>{item.badge}</Badge>
                  </div>
                ) : null}
                {item.note ? (
                  <p className="mt-1 text-[8px] leading-snug text-text-dim">{item.note}</p>
                ) : null}
              </motion.div>
            ))}
          </div>
        </section>

        <section
          className="mb-3 grid gap-2"
          style={{
            gridTemplateColumns: `repeat(${Math.min(day.extras.length, 5)}, minmax(0, 1fr))`,
          }}
        >
          {day.extras.map((extra) => (
            <div
              key={`${extra.label}-${extra.detail ?? ""}`}
              className="glass-card flex flex-col items-start gap-1.5 px-2.5 py-2.5"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-soft text-orange">
                <ExtraIcon icon={extra.icon} className="h-3.5 w-3.5" />
              </span>
              <span className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-white">
                {extra.label}
              </span>
              {extra.detail ? (
                <span className="text-[8px] leading-snug text-text-muted">{extra.detail}</span>
              ) : (
                <span className="text-[8px] text-text-dim">Complete</span>
              )}
            </div>
          ))}
        </section>

        {day.hasNotes ? <NotesBlock /> : <div className="mt-auto" />}

        <PageFooter />
      </div>
    </article>
  );
}
