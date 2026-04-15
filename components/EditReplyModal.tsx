"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface EditReplyModalProps {
  initialValue: string;
  open: boolean;
  isSaving: boolean;
  onClose: () => void;
  onSave: (value: string) => Promise<void>;
}

export function EditReplyModal({
  initialValue,
  open,
  isSaving,
  onClose,
  onSave,
}: EditReplyModalProps) {
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState("");

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0A0A0A]/30 px-6">
      <div className="w-full max-w-xl rounded-xl border border-[#E8E8E6] bg-white p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-[#0A0A0A]">Edit AI reply</h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              Refine the suggested response before sending it to the customer.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[#6B7280] transition-all duration-200 hover:bg-[#F4F4F3] hover:text-[#0A0A0A]"
            aria-label="Close edit reply modal"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="mt-6">
          <Textarea
            aria-label="Edit AI reply"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            rows={6}
          />
          {error ? <p className="mt-2 text-sm text-[#DC2626]">{error}</p> : null}
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={onClose} disabled={isSaving}>
            Cancel
          </Button>
          <Button
            onClick={async () => {
              if (!value.trim()) {
                setError("Reply text cannot be empty.");
                return;
              }

              setError("");
              await onSave(value.trim());
            }}
            disabled={isSaving}
          >
            {isSaving ? "Saving..." : "Save reply"}
          </Button>
        </div>
      </div>
    </div>
  );
}
