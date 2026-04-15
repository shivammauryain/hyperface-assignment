import { NextResponse } from "next/server";

import { createSupabaseServerClient } from "@/lib/supabase";
import { buildApiError } from "@/lib/utils";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase.from("tickets").select("*").eq("id", id).single();

    if (error || !data) {
      return NextResponse.json(buildApiError("Ticket not found.", "NOT_FOUND"), {
        status: 404,
      });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("GET /api/tickets/[id] failed", error);
    return NextResponse.json(buildApiError("Unable to fetch ticket.", "INTERNAL_ERROR"), {
      status: 500,
    });
  }
}
