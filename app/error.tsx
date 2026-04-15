"use client";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-[#FAFAF9]">
        <main className="mx-auto flex min-h-screen max-w-2xl items-center px-6">
          <div className="w-full rounded-xl border border-[#FECACA] bg-white p-8">
            <h1 className="text-3xl font-semibold text-[#0A0A0A]">Something went wrong</h1>
            <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">{error.message}</p>
            <Button className="mt-6" onClick={reset}>
              Retry
            </Button>
          </div>
        </main>
      </body>
    </html>
  );
}
