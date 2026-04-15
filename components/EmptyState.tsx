import Link from "next/link";

import { COPY, ROUTES } from "@/lib/constants";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#E8E8E6] bg-white px-6 py-16 text-center">
      <div className="relative mb-8 h-24 w-24">
        <div className="absolute inset-x-4 top-5 h-10 rounded-xl border border-[#E8E8E6] bg-[#FAFAF9]" />
        <div className="absolute inset-x-2 top-8 h-10 rounded-xl border border-[#E8E8E6] bg-white" />
        <div className="absolute inset-x-6 top-3 h-6 rounded-full border border-[#E8E8E6] bg-[#EFF6FF]" />
      </div>
      <h3 className="text-xl font-semibold text-[#0A0A0A]">{COPY.ticketsEmptyTitle}</h3>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#6B7280]">
        {COPY.ticketsEmptyDescription}
      </p>
      <Link
        href={ROUTES.submit}
        className="mt-8 inline-flex h-11 items-center justify-center rounded-lg bg-[#0A0A0A] px-5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1A1A1A] hover:shadow-sm"
      >
        Submit a ticket
      </Link>
    </div>
  );
}
