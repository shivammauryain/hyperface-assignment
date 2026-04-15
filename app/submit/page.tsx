import { TicketForm } from "@/components/TicketForm";

export default function SubmitPage() {
  return (
    <section className="mx-auto max-w-3xl">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-[#0A0A0A]">
          Submit a support ticket
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">
          Share what happened and the AI assistant will prepare a category suggestion and draft reply for your team.
        </p>
      </header>
      <div className="mt-10">
        <TicketForm />
      </div>
    </section>
  );
}
