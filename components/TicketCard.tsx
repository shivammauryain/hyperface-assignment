import Link from "next/link";

import { CategoryBadge } from "@/components/CategoryBadge";
import { ConfidenceBar } from "@/components/ConfidenceBar";
import { StatusBadge } from "@/components/StatusBadge";
import { Card } from "@/components/ui/card";
import type { Ticket } from "@/lib/types";
import { formatRelativeTime, truncateText } from "@/lib/utils";

export function TicketCard({ ticket }: { ticket: Ticket }) {
  const isProcessing = ticket.category === "PROCESSING";

  return (
    <article>
      <Card className="grid gap-4 p-6 md:grid-cols-[200px_minmax(0,1fr)_180px] md:items-start">
        <div className="flex flex-wrap gap-2">
          <CategoryBadge category={ticket.category} />
          <StatusBadge status={ticket.status} />
          {isProcessing ? (
            <span className="inline-flex items-center rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-1 text-xs font-medium text-[#B45309]">
              <span className="mr-2 h-2 w-2 animate-pulse rounded-full bg-[#D97706]" />
              AI Processing...
            </span>
          ) : null}
        </div>

        <div className="min-w-0">
          <h3 className="text-base font-semibold text-[#0A0A0A]">{ticket.name}</h3>
          <p className="mt-1 text-sm text-[#6B7280]">{ticket.email}</p>
          <p className="mt-3 truncate text-sm text-[#4B5563]">{truncateText(ticket.description, 140)}</p>
          <p className="mt-4 text-sm text-[#6B7280]">{formatRelativeTime(ticket.created_at)}</p>
        </div>

        <div className="flex flex-col items-start gap-4 md:items-end">
          <ConfidenceBar confidence={ticket.confidence} />
          <Link
            href={`/tickets/${ticket.id}`}
            className="text-sm font-medium text-[#2563EB] transition-all duration-200 hover:text-[#1D4ED8]"
          >
            View
          </Link>
        </div>
      </Card>
    </article>
  );
}
