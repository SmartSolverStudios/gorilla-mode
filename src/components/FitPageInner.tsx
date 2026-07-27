"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Scales page content down (never up) so everything fits inside a fixed A4 frame.
 */
export function FitPageInner({ children }: { children: ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const content = contentRef.current;
    if (!frame || !content) return;

    const measure = () => {
      content.style.transform = "none";
      const available = frame.clientHeight;
      const needed = content.scrollHeight;
      const next = needed > available ? Math.max(0.72, available / needed) : 1;
      setScale(next);
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    observer.observe(content);
    window.addEventListener("resize", measure);

    // Fonts / images can shift height after first paint
    const fontsReady =
      "fonts" in document
        ? document.fonts.ready.then(measure)
        : Promise.resolve();

    const t1 = window.setTimeout(measure, 80);
    const t2 = window.setTimeout(measure, 320);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      void fontsReady;
    };
  }, []);

  return (
    <div ref={frameRef} className="page-fit-frame">
      <div
        ref={contentRef}
        className="page-inner page-fit-content"
        style={{
          transform: scale < 0.999 ? `scale(${scale})` : undefined,
        }}
        data-fit-scale={scale.toFixed(3)}
      >
        {children}
      </div>
    </div>
  );
}
