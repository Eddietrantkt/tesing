"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/", label: "Explore" },
  { href: "/results", label: "Results" },
  { href: "/workflow", label: "Workflow" },
  { href: "/trace", label: "Trace" },
];

export function TabNav({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname();
  return (
    <nav
      className={
        compact
          ? "flex items-center gap-6"
          : "flex gap-1 border-b border-[var(--outline-variant)] pb-2"
      }
    >
      {TABS.map((tab) => {
        const active =
          tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={
              compact
                ? `font-body text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                    active
                      ? "border-b-2 border-[var(--primary)] pb-1 text-[var(--primary)]"
                      : "text-[var(--on-surface-variant)] hover:text-[var(--primary)]"
                  }`
                : `rounded-md px-3 py-1.5 text-sm font-medium transition ${
                    active
                      ? "bg-[var(--primary)] text-white"
                      : "text-[var(--on-surface-variant)] hover:bg-white"
                  }`
            }
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
