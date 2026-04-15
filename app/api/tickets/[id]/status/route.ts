import { NextResponse } from "next/server";

import { createSupabaseServerClient } from "@/lib/supabase";
import type { TicketStatus } from "@/lib/types";
import { buildApiError } from "@/lib/utils";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = (await request.json()) as { status?: TicketStatus };

    if (body.status !== "OPEN" && body.status !== "RESOLVED") {
      return NextResponse.json(buildApiError("Invalid ticket status.", "VALIDATION_ERROR"), {
        status: 400,
      });
    }

    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase
      .from("tickets")
      .update({ status: body.status })
      .eq("id", id)
      .select("*")
      .single();

    if (error || !data) {
      return NextResponse.json(buildApiError("Unable to update status.", "STATUS_UPDATE_FAILED"), {
        status: 500,
      });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("POST /api/tickets/[id]/status failed", error);
    return NextResponse.json(buildApiError("Unable to update status.", "INTERNAL_ERROR"), {
      status: 500,
    });
  }
}
