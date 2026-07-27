"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export function DownloadPdfButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDownload() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/pdf", { method: "GET" });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error ?? "PDF genereren mislukt");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "Gorilla-Mode-Hybrid-Strength-2026.pdf";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Er ging iets mis");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center gap-3">
      {error ? (
        <span className="hidden text-xs text-red-400 sm:inline">{error}</span>
      ) : null}
      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleDownload}
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-2xl border border-orange/40 bg-gradient-to-b from-orange to-[#e56d00] px-4 py-2.5 text-sm font-bold text-black shadow-[0_0_28px_rgba(255,122,0,0.35)] transition disabled:cursor-wait disabled:opacity-70"
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Download className="h-4 w-4" strokeWidth={2.5} />
        )}
        {loading ? "PDF genereren…" : "Download PDF"}
      </motion.button>
    </div>
  );
}
