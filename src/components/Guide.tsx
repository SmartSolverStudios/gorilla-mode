"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { CoverPage } from "@/components/CoverPage";
import { DownloadPdfButton } from "@/components/DownloadPdfButton";
import { WorkoutPage } from "@/components/WorkoutPage";
import { workoutDays } from "@/data/workouts";

function GuideInner() {
  const params = useSearchParams();
  const pdfMode = params.get("pdf") === "1";

  return (
    <div className="guide-shell" data-pdf-mode={pdfMode ? "true" : "false"}>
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
        <div className="guide-shell min-h-screen flex items-center justify-center text-text-muted">
          Laden…
        </div>
      }
    >
      <GuideInner />
    </Suspense>
  );
}
