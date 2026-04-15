"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useTransition } from "react";

import { EmptyState } from "@/components/EmptyState";
import { TicketCard } from "@/components/TicketCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CATEGORY_OPTIONS,
  COPY,
  ROUTES,
  STATUS_OPTIONS,
} from "@/lib/constants";
import type { Ticket, TicketCategory, TicketStatus } from "@/lib/types";
import { cn, sortTickets } from "@/lib/utils";

interface TicketsDashboardProps {
  initialTickets: Ticket[];
  initialStatus: TicketStatus | "ALL";
  initialCategory: TicketCategory | "ALL";
  initialSort: "newest" | "oldest";
}

function FilterPill({
  active,
  children,
  href,
}: {
  active: boolean;
  children: React.ReactNode;
  href: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-9 items-center rounded-full border px-4 text-sm font-medium transition-all duration-200",
        active
          ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
          : "border-[#E8E8E6] bg-white text-[#6B7280] hover:border-[#D1D5DB] hover:text-[#0A0A0A]",
      )}
    >
      {children}
    </Link>
  );
}

export function TicketsDashboard({
  initialTickets,
  initialStatus,
  initialCategory,
  initialSort,
}: TicketsDashboardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const interval = window.setInterval(() => {
      router.refresh();
    }, 30_000);

    return () => window.clearInterval(interval);
  }, [router]);

  const sortedTickets = useMemo(
    () => sortTickets(initialTickets, initialSort),
    [initialSort, initialTickets],
  );

  function buildHref(key: "status" | "category" | "sort", value: string): string {
    const params = new URLSearchParams(searchParams.toString());

    if (value === "ALL") {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    return params.toString() ? `${pathname}?${params.toString()}` : pathname;
  }

  function toggleSort() {
    const params = new URLSearchParams(searchParams.toString());
    const nextSort = initialSort === "newest" ? "oldest" : "newest";
    params.set("sort", nextSort);

    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  }

  return (
    <section className="space-y-8">
      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#0A0A0A]">
            {COPY.ticketsTitle}
          </h1>
          <p className="mt-3 text-sm text-[#6B7280]">
            Review every incoming request, inspect the AI recommendation, and resolve tickets with context.
          </p>
        </div>
        <Badge className="w-fit border-[#E8E8E6] bg-white text-[#0A0A0A]">
          {initialTickets.length} total
        </Badge>
      </header>

      <div className="rounded-xl border border-[#E8E8E6] bg-white p-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="flex flex-wrap gap-2">
              {STATUS_OPTIONS.map((option) => (
                <FilterPill
                  key={option}
                  href={buildHref("status", option)}
                  active={initialStatus === option}
                >
                  {option}
                </FilterPill>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORY_OPTIONS.map((option) => (
                <FilterPill
                  key={option}
                  href={buildHref("category", option)}
                  active={initialCategory === option}
                >
                  {option}
                </FilterPill>
              ))}
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={toggleSort} disabled={isPending}>
            {initialSort === "newest" ? "Newest" : "Oldest"}
          </Button>
        </div>
      </div>

      {sortedTickets.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="space-y-4">
          {sortedTickets.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))}
        </div>
      )}

      <div className="flex justify-end">
        <Link
          href={ROUTES.submit}
          className="inline-flex h-11 items-center justify-center rounded-lg px-5 text-sm font-medium text-[#0A0A0A] transition-all duration-200 hover:bg-[#F4F4F3]"
        >
          Submit another ticket
        </Link>
      </div>
    </section>
  );
}
