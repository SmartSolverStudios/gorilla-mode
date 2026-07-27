"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { CoverPage } from "@/components/CoverPage";
import { DownloadPdfButton } from "@/components/DownloadPdfButton";
import { WorkoutPage } from "@/components/WorkoutPage";
import { workoutDays } from "@/data/workouts";

function DayNav({ pdfMode }: { pdfMode: boolean }) {
  if (pdfMode) return null;

  return (
    <nav className="no-print sticky top-[68px] z-40 w-full border-b border-white/5 bg-[#0b0b0b]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1080px] gap-2 overflow-x-auto px-4 py-3">
        <a
          href="#top"
          className="shrink-0 rounded-full border border-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-text-muted transition hover:border-orange/40 hover:text-orange"
        >
          Cover
        </a>
        {workoutDays.map((day) => (
          <a
            key={day.id}
            href={`#${day.id}`}
            className="shrink-0 rounded-full border border-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-text-muted transition hover:border-orange/40 hover:text-orange"
          >
            {day.title}
            {day.titleAccent ? ` ${day.titleAccent.split("·")[0].trim()}` : ""}
          </a>
        ))}
      </div>
    </nav>
  );
}

function GuideInner() {
  const params = useSearchParams();
  const pdfMode = params.get("pdf") === "1";

  return (
    <div
      id="top"
      className="guide-shell"
      data-pdf-mode={pdfMode ? "true" : "false"}
    >
      <header className="guide-toolbar no-print">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-orange">
            Gorilla Mode
          </p>
          <p className="text-sm font-semibold text-white/90">
            Hybrid Strength Program · 2026
          </p>
        </div>
        <DownloadPdfButton />
      </header>

      <DayNav pdfMode={pdfMode} />

      <main className="guide-pages">
        <CoverPage reduceMotion={pdfMode} />
        {workoutDays.map((day, index) => (
          <WorkoutPage
            key={day.id}
            day={day}
            index={index}
            reduceMotion={pdfMode}
          />
        ))}
      </main>
    </div>
  );
}

export function Guide() {
  return (
    <Suspense
      fallback={
        <div className="guide-shell flex min-h-screen items-center justify-center text-text-muted">
          Laden…
        </div>
      }
    >
      <GuideInner />
    </Suspense>
  );
}
