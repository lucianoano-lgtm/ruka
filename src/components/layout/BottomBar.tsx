"use client";

import Link from "next/link";
import { Home, Package, Receipt, Settings } from "lucide-react";

export type NavTab = "inicio" | "gastos" | "despensa" | "ajustes";

interface BottomBarProps {
  active: NavTab;
}

const tabs: { id: NavTab; label: string; href: string; icon: typeof Home }[] = [
  { id: "inicio", label: "Inicio", href: "/inicio", icon: Home },
  { id: "gastos", label: "Gastos", href: "/gastos", icon: Receipt },
  { id: "despensa", label: "Despensa", href: "/despensa", icon: Package },
  { id: "ajustes", label: "Ajustes", href: "/ajustes", icon: Settings },
];

export function BottomBar({ active }: BottomBarProps) {
  return (
    <nav
      aria-label="Navegación principal"
      className="sticky bottom-0 z-20 flex h-[72px] w-full shrink-0 items-start border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] px-[8px] pb-[max(16px,env(safe-area-inset-bottom))] pt-[10px] md:hidden"
    >
      {tabs.map(({ id, label, href, icon: Icon }) => {
        const isActive = active === id;
        return (
          <Link
            key={id}
            href={href}
            className="flex flex-1 flex-col items-center gap-[4px] rounded-[8px] py-0.5 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
          >
            <Icon
              className={`size-[20px] ${
                isActive
                  ? "text-[var(--color-brand-primary)]"
                  : "text-[var(--color-text-secondary)]"
              }`}
              strokeWidth={isActive ? 2.25 : 1.75}
            />
            <span
              className={`text-caption-micro ${
                isActive
                  ? "text-[var(--color-brand-primary)]"
                  : "text-[var(--color-text-secondary)]"
              }`}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
