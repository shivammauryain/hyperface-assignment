"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

function getBarColor(confidence: number): string {
  if (confidence < 0.5) {
    return "bg-[#DC2626]";
  }

  if (confidence <= 0.75) {
    return "bg-[#D97706]";
  }

  return "bg-[#16A34A]";
}

export function ConfidenceBar({ confidence }: { confidence: number | null }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  if (confidence === null) {
    return <span className="text-sm text-[#6B7280]">-</span>;
  }

  const percentage = Math.round(confidence * 100);

  return (
    <div className="flex items-center gap-3">
      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-[#ECECEA]">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500 ease-out",
            getBarColor(confidence),
          )}
          style={{ width: mounted ? `${percentage}%` : "0%" }}
        />
      </div>
      <span className="min-w-8 text-sm text-[#6B7280]">{percentage}%</span>
    </div>
  );
}
