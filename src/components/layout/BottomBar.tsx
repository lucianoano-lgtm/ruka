"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Package, Receipt, Settings } from "lucide-react";
import { formatCLP, useRukaStore } from "@/store/useRukaStore";

export type NavTab = "inicio" | "gastos" | "despensa" | "ajustes";

export const navTabs: {
  id: NavTab;
  label: string;
  href: string;
  icon: typeof Home;
}[] = [
  { id: "inicio", label: "Inicio", href: "/inicio", icon: Home },
  { id: "gastos", label: "Gastos", href: "/gastos", icon: Receipt },
  { id: "despensa", label: "Despensa", href: "/despensa", icon: Package },
  { id: "ajustes", label: "Ajustes", href: "/ajustes", icon: Settings },
];

/** Insignias de cada pestaña, compartidas por la barra inferior y el menú lateral. */
export function useNavBadges(): Partial<Record<NavTab, string>> {
  const { tasks, pendingDebtAmount, debtStatus, shoppingList } = useRukaStore();
  const pendingTasks = tasks.filter((t) => !t.completed).length;
  return {
    inicio: pendingTasks > 0 ? String(pendingTasks) : undefined,
    gastos:
      debtStatus !== "confirmado" && pendingDebtAmount > 0
        ? formatCLP(pendingDebtAmount).replace(" CLP", "")
        : undefined,
    despensa: shoppingList.length > 0 ? String(shoppingList.length) : undefined,
  };
}

/**
 * Barra de navegación inferior (móvil). Vive una sola vez en PrototypeShell,
 * fuera del área con scroll, así que siempre queda pegada al fondo del viewport.
 */
export function BottomBar() {
  const pathname = usePathname();
  const badges = useNavBadges();

  return (
    <nav
      aria-label="Navegación principal"
      className="z-30 flex w-full shrink-0 items-stretch border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] px-2 pb-[max(8px,env(safe-area-inset-bottom))] pt-1.5 md:hidden"
    >
      {navTabs.map(({ id, label, href, icon: Icon }) => {
        const isActive = pathname.startsWith(href);
        const count = id === "gastos" ? undefined : badges[id];
        return (
          <Link
            key={id}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className="flex min-h-[52px] flex-1 flex-col items-center justify-center gap-1 rounded-[10px] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
          >
            <span
              className={`relative flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                isActive ? "bg-[var(--color-brand-soft)]" : ""
              }`}
            >
              <Icon
                aria-hidden
                className={`size-[20px] ${
                  isActive
                    ? "text-[var(--color-brand-primary-hover)]"
                    : "text-[var(--color-text-secondary)]"
                }`}
                strokeWidth={isActive ? 2.25 : 1.75}
              />
              {count && (
                <span className="absolute -right-0.5 -top-1 min-w-[18px] rounded-full bg-[var(--color-brand-primary)] px-1 text-center text-[10px] font-bold leading-[18px] text-[var(--color-text-primary)]">
                  {count}
                  <span className="sr-only"> pendientes</span>
                </span>
              )}
              {id === "gastos" && badges.gastos && (
                <span
                  role="img"
                  aria-label="Tienes un pago pendiente"
                  className="absolute right-1.5 top-0 size-2 rounded-full bg-[var(--color-status-agotado)]"
                />
              )}
            </span>
            <span
              className={`text-caption-micro ${
                isActive
                  ? "font-semibold text-[var(--color-text-primary)]"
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
