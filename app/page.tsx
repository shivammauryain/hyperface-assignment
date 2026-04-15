import Link from "next/link";
import { ArrowRight, Bot, CheckCircle2, Sparkles } from "lucide-react";

import { Card } from "@/components/ui/card";
import {
  COPY,
  FEATURE_ITEMS,
  HOW_IT_WORKS_STEPS,
  ROUTES,
} from "@/lib/constants";

const icons = {
  triage: Sparkles,
  reply: Bot,
  resolve: CheckCircle2,
} as const;

const primaryLinkClassName =
  "inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#0A0A0A] px-6 text-base font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1A1A1A] hover:shadow-sm";

const outlineLinkClassName =
  "inline-flex h-12 items-center justify-center rounded-lg border border-[#E8E8E6] bg-white px-6 text-base font-medium text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FAFAF9]";

export default function HomePage() {
  return (
    <div className="space-y-16 pb-12">
      <section className="pt-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-[#2563EB]">
            AI-Powered Support For Modern Teams
          </p>
          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-[#0A0A0A] sm:text-6xl">
            {COPY.heroTitle}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#6B7280]">
            {COPY.heroSubtitle}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href={ROUTES.submit} className={primaryLinkClassName}>
              Submit a ticket
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href={ROUTES.tickets} className={outlineLinkClassName}>
              View dashboard
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {FEATURE_ITEMS.map((feature) => {
          const Icon = icons[feature.key];

          return (
            <Card key={feature.key} className="p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E8E8E6] bg-[#FAFAF9]">
                <Icon className="h-5 w-5 text-[#0A0A0A]" />
              </div>
              <h2 className="mt-6 text-xl font-medium text-[#0A0A0A]">{feature.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">{feature.description}</p>
            </Card>
          );
        })}
      </section>

      <section className="rounded-xl border border-[#E8E8E6] bg-white p-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-medium text-[#0A0A0A]">How it works</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">
            A simple flow for collecting support queries, generating AI assistance, and closing the loop quickly.
          </p>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <div key={step.number} className="relative">
              {index < HOW_IT_WORKS_STEPS.length - 1 ? (
                <div className="absolute left-8 top-8 hidden h-px w-[calc(100%-2rem)] bg-[#E8E8E6] md:block" />
              ) : null}
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#E8E8E6] bg-[#FAFAF9] text-sm font-semibold text-[#0A0A0A]">
                {step.number}
              </div>
              <h3 className="mt-6 text-lg font-medium text-[#0A0A0A]">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#E8E8E6] pt-8 text-sm text-[#6B7280]">
        {COPY.footerLabel}
      </footer>
    </div>
  );
}
