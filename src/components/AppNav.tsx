"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/customer/dashboard", label: "Customer" },
  { href: "/operator/dashboard", label: "Operator" },
  { href: "/reviewer/dashboard", label: "Reviewer" },
  { href: "/admin/dashboard", label: "Admin" },
];

export function AppNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-base font-semibold text-foreground">
          PledgeOS
        </Link>
        <button
          type="button"
          className="inline-flex items-center rounded-[var(--radius-md)] border border-border px-3 py-2 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          Menu
        </button>
        <nav
          id="main-nav"
          aria-label="Primary"
          className={`${open ? "flex" : "hidden"} absolute left-0 top-14 z-40 w-full flex-col gap-1 border-b border-border bg-surface p-4 md:static md:flex md:w-auto md:flex-row md:items-center md:gap-2 md:border-0 md:p-0`}
        >
          {NAV_ITEMS.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-[var(--radius-md)] px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  active
                    ? "bg-brand-muted text-foreground"
                    : "text-muted-foreground hover:bg-surface-muted hover:text-foreground"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
