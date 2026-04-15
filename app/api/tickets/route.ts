import { after, NextRequest, NextResponse } from "next/server";

import { analyzeTicket } from "@/lib/gemini";
import { createSupabaseServerClient } from "@/lib/supabase";
import type { CreateTicketPayload, Ticket } from "@/lib/types";
import { buildApiError, validateCreateTicketPayload } from "@/lib/utils";

async function processTicketWithAI(ticketId: string, description: string): Promise<void> {
  try {
    const supabase = createSupabaseServerClient();
    const result = await analyzeTicket(description);

    await supabase
      .from("tickets")
      .update({
        category: result.category,
        ai_reply: result.reply,
        confidence: result.confidence,
      })
      .eq("id", ticketId);
  } catch (error) {
    console.error("Asynchronous AI processing failed", error);
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = createSupabaseServerClient();
    const status = request.nextUrl.searchParams.get("status");
    const category = request.nextUrl.searchParams.get("category");

    let query = supabase.from("tickets").select("*").order("created_at", { ascending: false });

    if (status === "OPEN" || status === "RESOLVED") {
      query = query.eq("status", status);
    }

    if (
      category === "PAYMENT" ||
      category === "LOGIN" ||
      category === "BUG" ||
      category === "OTHER" ||
      category === "PROCESSING"
    ) {
      query = query.eq("category", category);
    }

    const { data, error } = await query;

    if (error) {
      return NextResponse.json(buildApiError(error.message, "TICKETS_FETCH_FAILED"), {
        status: 500,
      });
    }

    return NextResponse.json(data satisfies Ticket[]);
  } catch (error) {
    console.error("GET /api/tickets failed", error);
    return NextResponse.json(buildApiError("Unable to fetch tickets.", "INTERNAL_ERROR"), {
      status: 500,
    });
  }
}

export async function POST(request: NextRequest) {
  try {
    const payload = (await request.json()) as CreateTicketPayload;
    const validationErrors = validateCreateTicketPayload(payload);

    if (Object.keys(validationErrors).length > 0) {
      return NextResponse.json(
        buildApiError("Invalid ticket submission payload.", "VALIDATION_ERROR"),
        { status: 400 },
      );
    }

    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase
      .from("tickets")
      .insert({
        name: payload.name.trim(),
        email: payload.email.trim(),
        description: payload.description.trim(),
        status: "OPEN",
        category: "PROCESSING",
      })
      .select("id,status,description")
      .single();

    if (error || !data) {
      return NextResponse.json(
        buildApiError(error?.message ?? "Unable to create ticket.", "TICKET_CREATE_FAILED"),
        { status: 500 },
      );
    }

    after(async () => {
      await processTicketWithAI(data.id, data.description);
    });

    return NextResponse.json({ ticketId: data.id, status: data.status }, { status: 201 });
  } catch (error) {
    console.error("POST /api/tickets failed", error);
    return NextResponse.json(buildApiError("Unable to create ticket.", "INTERNAL_ERROR"), {
      status: 500,
    });
  }
}
