"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { APP_NAME, ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const navItems = [
  { href: ROUTES.submit, label: "Submit ticket" },
  { href: ROUTES.tickets, label: "Dashboard" },
] as const;

function LogoMark() {
  return (
    <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5" width="12" height="12" rx="4" fill="#0A0A0A" />
      <rect x="9" y="9" width="12" height="12" rx="4" fill="#2563EB" fillOpacity="0.9" />
    </svg>
  );
}

function NavLinks({ mobile = false, onNavigate }: { mobile?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className={cn("flex items-center gap-2", mobile && "flex-col items-stretch")}>
      {navItems.map((item) => {
        const active = pathname === item.href;
        const isPrimary = item.href === ROUTES.tickets;

        if (isPrimary) {
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "inline-flex h-9 items-center justify-center rounded-lg bg-[#0A0A0A] px-4 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1A1A1A] hover:shadow-sm",
                active && "bg-[#111827]",
              )}
            >
              {item.label}
            </Link>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "inline-flex h-9 items-center rounded-lg px-3 text-sm font-medium text-[#6B7280] transition-all duration-200 hover:bg-[#F4F4F3] hover:text-[#0A0A0A]",
              active && "bg-[#F4F4F3] text-[#0A0A0A]",
              mobile && "justify-center",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#E8E8E6] bg-white/95 backdrop-blur">
      <nav
        className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-6"
        aria-label="Primary"
      >
        <Link href={ROUTES.home} className="flex items-center gap-3">
          <LogoMark />
          <span className="text-sm font-medium text-[#0A0A0A]">{APP_NAME}</span>
        </Link>
        <div className="hidden md:flex">
          <NavLinks />
        </div>
        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8E8E6] text-[#0A0A0A] transition-all duration-200 hover:bg-[#F4F4F3] md:hidden"
        >
          <span className="sr-only">Menu</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          </svg>
        </button>
      </nav>
      {open ? (
        <div className="border-t border-[#E8E8E6] bg-white px-6 py-4 md:hidden">
          <NavLinks mobile onNavigate={() => setOpen(false)} />
        </div>
      ) : null}
    </header>
  );
}
