import Link from "next/link";

export default function TicketNotFound() {
  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-[#E8E8E6] bg-white p-8 text-center">
      <h1 className="text-3xl font-semibold text-[#0A0A0A]">Ticket not found</h1>
      <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">
        The ticket ID you requested does not exist or may have been removed from the demo dataset.
      </p>
      <Link
        href="/tickets"
        className="mt-8 inline-flex h-11 items-center justify-center rounded-lg bg-[#0A0A0A] px-5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1A1A1A] hover:shadow-sm"
      >
        Back to dashboard
      </Link>
    </div>
  );
}
