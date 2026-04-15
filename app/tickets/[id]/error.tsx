"use client";

import { Button } from "@/components/ui/button";

export default function TicketError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-[#FECACA] bg-white p-8">
      <h2 className="text-2xl font-semibold text-[#0A0A0A]">Unable to load this ticket</h2>
      <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">{error.message}</p>
      <Button className="mt-6" onClick={reset}>
        Retry
      </Button>
    </div>
  );
}
