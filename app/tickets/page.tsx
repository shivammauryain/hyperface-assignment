import { TicketsDashboard } from "@/components/TicketsDashboard";
import { createSupabaseServerClient } from "@/lib/supabase";
import type { Ticket, TicketCategory, TicketStatus } from "@/lib/types";
import { normalizeCategory, normalizeStatus } from "@/lib/utils";

export default async function TicketsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; category?: string; sort?: string }>;
}) {
  const params = await searchParams;
  const status = normalizeStatus(params.status ?? null);
  const category = normalizeCategory(params.category ?? null);
  const sort = params.sort === "oldest" ? "oldest" : "newest";
  const supabase = createSupabaseServerClient();

  let query = supabase.from("tickets").select("*").order("created_at", { ascending: false });

  if (status !== "ALL") {
    query = query.eq("status", status);
  }

  if (category !== "ALL") {
    query = query.eq("category", category);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(error.message);
  }

  return (
    <TicketsDashboard
      initialTickets={(data ?? []) as Ticket[]}
      initialStatus={status as TicketStatus | "ALL"}
      initialCategory={category as TicketCategory | "ALL"}
      initialSort={sort}
    />
  );
}
