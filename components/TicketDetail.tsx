"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";

import { CategoryBadge } from "@/components/CategoryBadge";
import { ConfidenceBar } from "@/components/ConfidenceBar";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import type { Ticket } from "@/lib/types";
import { formatDateTime, getConfidenceCopy } from "@/lib/utils";

export function TicketDetail({ initialTicket }: { initialTicket: Ticket }) {
  const [ticket, setTicket] = useState(initialTicket);
  const [isSavingStatus, setIsSavingStatus] = useState(false);
  const [isEditingReply, setIsEditingReply] = useState(false);
  const [replyDraft, setReplyDraft] = useState(initialTicket.ai_reply ?? "");
  const [isSavingReply, setIsSavingReply] = useState(false);
  const [successFlash, setSuccessFlash] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function updateStatus(nextStatus: Ticket["status"]) {
    const previousTicket = ticket;
    setTicket((current) => ({ ...current, status: nextStatus }));
    setIsSavingStatus(true);
    setErrorMessage("");

    try {
      const response = await fetch(`/api/tickets/${ticket.id}/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });

      const payload = (await response.json()) as Ticket | { error: string };

      if (!response.ok || !("id" in payload)) {
        setTicket(previousTicket);
        setErrorMessage("We couldn't update the ticket status. Please try again.");
        return;
      }

      setTicket(payload);
    } catch (error) {
      console.error("Status update failed", error);
      setTicket(previousTicket);
      setErrorMessage("A network error interrupted the status update. Please retry.");
    } finally {
      setIsSavingStatus(false);
    }
  }

  async function saveReply() {
    if (!replyDraft.trim()) {
      setErrorMessage("Reply text cannot be empty.");
      return;
    }

    const previousTicket = ticket;
    const nextReply = replyDraft.trim();
    setTicket((current) => ({ ...current, ai_reply: nextReply }));
    setIsSavingReply(true);
    setErrorMessage("");
    setSuccessFlash("");

    try {
      const response = await fetch(`/api/tickets/${ticket.id}/reply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ai_reply: nextReply }),
      });

      const payload = (await response.json()) as Ticket | { error: string };

      if (!response.ok || !("id" in payload)) {
        setTicket(previousTicket);
        setErrorMessage("We couldn't save the AI reply. Please try again.");
        return;
      }

      setTicket(payload);
      setIsEditingReply(false);
      setSuccessFlash("AI reply saved successfully.");
      window.setTimeout(() => setSuccessFlash(""), 3000);
    } catch (error) {
      console.error("Reply update failed", error);
      setTicket(previousTicket);
      setErrorMessage("A network error interrupted the reply update. Please retry.");
    } finally {
      setIsSavingReply(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
      <div className="space-y-6">
        <Card className="p-8">
          <div className="flex flex-wrap items-center gap-3">
            <CategoryBadge category={ticket.category} />
            <StatusBadge status={ticket.status} />
          </div>
          <h1 className="mt-6 text-2xl font-semibold text-[#0A0A0A]">Support request</h1>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#6B7280]">Submitter</p>
              <p className="mt-2 text-sm font-medium text-[#0A0A0A]">{ticket.name}</p>
              <p className="mt-1 text-sm text-[#6B7280]">{ticket.email}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#6B7280]">Created</p>
              <p className="mt-2 text-sm text-[#0A0A0A]">{formatDateTime(ticket.created_at)}</p>
            </div>
          </div>
          <section className="mt-8">
            <h2 className="text-lg font-medium text-[#0A0A0A]">Description</h2>
            <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-[#4B5563]">
              {ticket.description}
            </p>
          </section>
        </Card>

        <Card className="p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-lg font-medium text-[#0A0A0A]">AI reply</h2>
              <p className="mt-2 text-sm text-[#6B7280]">
                Review and refine the draft response before sending it to the customer.
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={() => setIsEditingReply(true)}>
              Edit Reply
            </Button>
          </div>

          {isEditingReply ? (
            <div className="mt-6 space-y-4">
              <Textarea
                rows={7}
                aria-label="Edit AI reply"
                value={replyDraft}
                onChange={(event) => setReplyDraft(event.target.value)}
              />
              <div className="flex flex-wrap gap-3">
                <Button onClick={saveReply} disabled={isSavingReply}>
                  {isSavingReply ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  {isSavingReply ? "Saving..." : "Save"}
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setReplyDraft(ticket.ai_reply ?? "");
                    setIsEditingReply(false);
                  }}
                  disabled={isSavingReply}
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <p className="mt-6 whitespace-pre-wrap text-sm leading-relaxed text-[#4B5563]">
              {ticket.ai_reply ?? "AI is still generating a suggested reply for this ticket."}
            </p>
          )}

          {successFlash ? (
            <div className="mt-4 rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-4 py-3 text-sm text-[#15803D]">
              {successFlash}
            </div>
          ) : null}
          {errorMessage ? (
            <div className="mt-4 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm text-[#B91C1C]">
              {errorMessage}
            </div>
          ) : null}
        </Card>
      </div>

      <aside className="space-y-6">
        <Card className="p-6">
          <h2 className="text-lg font-medium text-[#0A0A0A]">Status</h2>
          <div className="mt-4">
            <StatusBadge status={ticket.status} />
          </div>
          <Button
            className="mt-6 w-full"
            variant={ticket.status === "OPEN" ? "primary" : "outline"}
            onClick={() => updateStatus(ticket.status === "OPEN" ? "RESOLVED" : "OPEN")}
            disabled={isSavingStatus}
          >
            {isSavingStatus ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {ticket.status === "OPEN" ? "Mark as Resolved" : "Reopen"}
          </Button>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-medium text-[#0A0A0A]">AI Analysis</h2>
          <div className="mt-4">
            <CategoryBadge category={ticket.category} />
          </div>
          <div className="mt-5">
            <ConfidenceBar confidence={ticket.confidence} />
          </div>
          <p className="mt-4 text-sm text-[#6B7280]">{getConfidenceCopy(ticket.confidence)}</p>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-medium text-[#0A0A0A]">Ticket metadata</h2>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="text-[#6B7280]">ID</dt>
              <dd className="mt-1 font-mono text-[#0A0A0A]">{ticket.id}</dd>
            </div>
            <div>
              <dt className="text-[#6B7280]">Created</dt>
              <dd className="mt-1 text-[#0A0A0A]">{formatDateTime(ticket.created_at)}</dd>
            </div>
            <div>
              <dt className="text-[#6B7280]">Last known status</dt>
              <dd className="mt-1 text-[#0A0A0A]">{ticket.status}</dd>
            </div>
          </dl>
        </Card>
      </aside>
    </div>
  );
}
