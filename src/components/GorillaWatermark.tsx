"use client";

import Image from "next/image";

type GorillaWatermarkProps = {
  className?: string;
  opacity?: number;
  position?: "center" | "right" | "cover";
};

export function GorillaWatermark({
  className = "",
  opacity = 0.1,
  position = "center",
}: GorillaWatermarkProps) {
  const positionClass =
    position === "cover"
      ? "right-[-8%] top-[8%] w-[72%] h-[78%]"
      : position === "right"
        ? "right-[-6%] bottom-[8%] w-[58%] h-[62%]"
        : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%]";

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute z-[1] select-none ${positionClass} ${className}`}
      style={{ opacity }}
    >
      <Image
        src="/gorilla.svg"
        alt=""
        fill
        className="object-contain"
        priority={position === "cover"}
      />
    </div>
  );
}
