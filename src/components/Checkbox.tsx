"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export function Checkbox({ defaultChecked = false }: { defaultChecked?: boolean }) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <button
      type="button"
      aria-pressed={checked}
      aria-label={checked ? "Afgevinkt" : "Afvinken"}
      onClick={() => setChecked((v) => !v)}
      className="checkbox inline-flex items-center justify-center"
      data-checked={checked}
    >
      {checked ? <Check className="h-3 w-3 text-black" strokeWidth={3} /> : null}
    </button>
  );
}
