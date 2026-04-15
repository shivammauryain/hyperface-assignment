import { NextResponse } from "next/server";

import { createSupabaseServerClient } from "@/lib/supabase";
import { buildApiError } from "@/lib/utils";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = (await request.json()) as { ai_reply?: string };

    if (!body.ai_reply?.trim()) {
      return NextResponse.json(buildApiError("Reply cannot be empty.", "VALIDATION_ERROR"), {
        status: 400,
      });
    }

    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase
      .from("tickets")
      .update({ ai_reply: body.ai_reply.trim() })
      .eq("id", id)
      .select("*")
      .single();

    if (error || !data) {
      return NextResponse.json(buildApiError("Unable to update reply.", "REPLY_UPDATE_FAILED"), {
        status: 500,
      });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("POST /api/tickets/[id]/reply failed", error);
    return NextResponse.json(buildApiError("Unable to update reply.", "INTERNAL_ERROR"), {
      status: 500,
    });
  }
}
