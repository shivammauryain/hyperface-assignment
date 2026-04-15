import Link from "next/link";
import { notFound } from "next/navigation";

import { TicketDetail } from "@/components/TicketDetail";
import { createSupabaseServerClient } from "@/lib/supabase";

export default async function TicketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase.from("tickets").select("*").eq("id", id).single();

  if (error || !data) {
    notFound();
  }

  return (
    <section className="space-y-8">
      <nav aria-label="Breadcrumb">
        <Link href="/tickets" className="text-sm text-[#6B7280] transition-colors hover:text-[#0A0A0A]">
          Tickets
        </Link>
        <span className="mx-2 text-[#9CA3AF]">/</span>
        <span className="text-sm font-medium text-[#0A0A0A]">#{id}</span>
      </nav>
      <TicketDetail initialTicket={data} />
    </section>
  );
}
