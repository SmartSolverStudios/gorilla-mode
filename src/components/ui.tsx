"use client";

import {
  Activity,
  ArrowRight,
  Brain,
  Dumbbell,
  Flame,
  Footprints,
  HeartPulse,
  Pencil,
  PersonStanding,
  StretchHorizontal,
  Timer,
  Waves,
  Zap,
} from "lucide-react";
import type { ReactNode } from "react";
import type { ExtraItem, WorkoutDay } from "@/data/workouts";
import { Checkbox } from "@/components/Checkbox";

export { Checkbox };

export function DayIcon({
  icon,
  className = "h-7 w-7",
}: {
  icon: WorkoutDay["icon"];
  className?: string;
}) {
  const props = { className, strokeWidth: 1.75 };
  switch (icon) {
    case "arm":
      return <Dumbbell {...props} />;
    case "leg":
      return <PersonStanding {...props} />;
    case "chest":
      return <HeartPulse {...props} />;
    case "back":
      return <Activity {...props} />;
    case "core":
      return <Flame {...props} />;
  }
}

export function ExtraIcon({
  icon,
  className = "h-4 w-4",
}: {
  icon: ExtraItem["icon"];
  className?: string;
}) {
  const props = { className, strokeWidth: 1.75 };
  switch (icon) {
    case "extra":
      return <Dumbbell {...props} />;
    case "cardio":
      return <Footprints {...props} />;
    case "sauna":
      return <Waves {...props} />;
    case "neck":
      return <Brain {...props} />;
    case "mobility":
      return <StretchHorizontal {...props} />;
  }
}

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-orange/40 bg-orange-soft px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-orange">
      {children}
    </span>
  );
}

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="progress-track w-full">
      <div
        className="progress-fill"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

export function SectionHeader({
  title,
  icon,
  badge,
}: {
  title: string;
  icon?: ReactNode;
  badge?: string;
}) {
  return (
    <div className="mb-2 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        {icon ? (
          <span className="flex h-7 w-7 items-center justify-center rounded-xl border border-orange/25 bg-orange-soft text-orange shadow-[0_0_18px_rgba(255,122,0,0.2)]">
            {icon}
          </span>
        ) : null}
        <h2 className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-orange">
          {title}
        </h2>
      </div>
      {badge ? <Badge>{badge}</Badge> : null}
    </div>
  );
}

export function TimerChip({ value }: { value: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-orange/15 px-1.5 py-0.5 text-[11px] font-extrabold tabular-nums tracking-wide text-orange">
      <Timer className="h-3 w-3" strokeWidth={2.25} />
      {value}
    </span>
  );
}

export function FlowArrow() {
  return (
    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-orange/80" strokeWidth={2.5} />
  );
}

export function NotesBlock() {
  return (
    <div className="glass-card mt-auto border-dashed border-orange/20 bg-bg-notes/80 p-2.5">
      <div className="mb-1.5 flex items-center gap-2">
        <Pencil className="h-3.5 w-3.5 text-orange" strokeWidth={2} />
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange">
          Coach Notes
        </span>
      </div>
      <div className="space-y-2.5 pt-0.5">
        <div className="h-px w-full border-b border-dashed border-white/10" />
        <div className="h-px w-full border-b border-dashed border-white/10" />
        <div className="h-px w-[70%] border-b border-dashed border-white/10" />
      </div>
    </div>
  );
}

export function PageChrome({
  brand = "GORILLA MODE",
  pageNumber,
}: {
  brand?: string;
  pageNumber: string;
}) {
  return (
    <div className="mb-2.5 flex items-start justify-between gap-4">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-text-muted">
          {brand}
        </p>
        <div className="mt-1 h-px w-16 bg-gradient-to-r from-orange to-transparent" />
      </div>
      <div className="relative">
        <span className="absolute inset-0 rounded-full bg-orange/25 blur-xl" />
        <span className="relative text-[36px] font-extrabold leading-none tracking-tight text-orange">
          {pageNumber}
        </span>
      </div>
    </div>
  );
}

export function PageFooter() {
  return (
    <div className="mt-auto pt-2.5">
      <div className="mb-1.5 h-px w-full bg-gradient-to-r from-transparent via-orange/70 to-transparent" />
      <div className="flex items-center justify-between gap-3">
        <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-text-muted">
          Discipline · Strength · Conditioning
        </p>
        <div className="page-footer-stripes" />
      </div>
    </div>
  );
}

export {
  Dumbbell,
  Flame,
  Footprints,
  HeartPulse,
  StretchHorizontal,
  Waves,
  Zap,
};
