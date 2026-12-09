"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import {
  CheckCircle2,
  Home,
  Package,
  Receipt,
  RotateCcw,
  Settings,
  X,
} from "lucide-react";
import { formatCLP, useRukaStore } from "@/store/useRukaStore";

export function PrototypeShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);

  const {
    householdName,
    hasCreatedProfile,
    tasks,
    lastCompletedTaskId,
    pendingDebtAmount,
    debtStatus,
    shoppingList,
    toast,
    clearToast,
    toggleTaskComplete,
    undoLastPurchase,
    resetDemo,
  } = useRukaStore();

  useEffect(() => {
    setHydrated(true);
  }, []);

  const isAuthRoute = pathname.startsWith("/acceso");

  useEffect(() => {
    if (!hydrated) return;
    if (!hasCreatedProfile && !isAuthRoute) {
      router.replace("/acceso/registro");
    }
  }, [hydrated, hasCreatedProfile, isAuthRoute, router]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      clearToast();
    }, 5000);
    return () => clearTimeout(timer);
  }, [toast, clearToast]);

  const handleToastUndo = () => {
    if (!toast) return;
    if (toast.onUndoType === "task" && lastCompletedTaskId) {
      toggleTaskComplete(lastCompletedTaskId);
    } else if (toast.onUndoType === "purchase") {
      undoLastPurchase();
    }
    clearToast();
  };

  const handleReset = () => {
    resetDemo();
    router.replace("/acceso/registro");
  };

  const pendingTasksCount = tasks.filter((t) => !t.completed).length;

  const navItems = [
    {
      id: "inicio",
      label: "Inicio",
      href: "/inicio",
      icon: Home,
      badge: pendingTasksCount > 0 ? String(pendingTasksCount) : undefined,
    },
    {
      id: "gastos",
      label: "Gastos",
      href: "/gastos",
      icon: Receipt,
      badge:
        debtStatus !== "confirmado" && pendingDebtAmount > 0
          ? formatCLP(pendingDebtAmount).replace(" CLP", "")
          : undefined,
    },
    {
      id: "despensa",
      label: "Despensa",
      href: "/despensa",
      icon: Package,
      badge: shoppingList.length > 0 ? String(shoppingList.length) : undefined,
    },
    {
      id: "ajustes",
      label: "Ajustes",
      href: "/ajustes",
      icon: Settings,
    },
  ];

  if (isAuthRoute) {
    return (
      <div className="flex min-h-[100dvh] w-full flex-col items-center justify-center bg-[var(--color-surface-canvas)] md:bg-[#f2ede4] md:p-6">
        <div className="flex min-h-[100dvh] w-full flex-col overflow-hidden bg-[var(--color-surface-canvas)] md:min-h-[680px] md:max-w-[460px] md:rounded-[20px] md:border md:border-[var(--color-border-subtle)] md:shadow-lg">
          {children}
        </div>
      </div>
    );
  }

  if (!hydrated || !hasCreatedProfile) {
    return <div className="min-h-[100dvh] w-full bg-[var(--color-surface-canvas)]" />;
  }

  return (
    <div className="flex min-h-[100dvh] w-full bg-[var(--color-surface-canvas)]">
      {/* Navegación lateral en tablet y desktop */}
      <aside
        aria-label="Navegación principal"
        className="sticky top-0 hidden h-[100dvh] shrink-0 flex-col justify-between border-r border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-4 md:flex md:w-[240px] lg:w-[264px]"
      >
        <div className="flex flex-col gap-6">
          <Link
            href="/inicio"
            className="flex items-center justify-between rounded-[var(--radius-card)] bg-[var(--color-brand-soft)]/70 px-3.5 py-3 transition-colors hover:bg-[var(--color-brand-soft)]"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-[8px] bg-[var(--color-brand-primary)] text-[15px] font-bold text-[var(--color-text-primary)]">
                R
              </span>
              <div className="flex flex-col">
                <span className="text-item-titulo leading-tight text-[var(--color-text-primary)]">
                  Ruka
                </span>
                <span className="text-caption-micro text-[var(--color-text-secondary)]">
                  {householdName}
                </span>
              </div>
            </div>
          </Link>

          <nav className="flex flex-col gap-1">
            {navItems.map(({ id, label, href, icon: Icon, badge }) => {
              const isActive = pathname.startsWith(href);
              return (
                <Link
                  key={id}
                  href={href}
                  className={`flex items-center justify-between rounded-[var(--radius-button)] px-3 py-2.5 text-label-chip transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)] ${
                    isActive
                      ? "bg-[var(--color-brand-soft)] text-[var(--color-text-primary)]"
                      : "text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-canvas)] hover:text-[var(--color-text-primary)]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      className={`size-[18px] ${
                        isActive
                          ? "text-[var(--color-brand-primary)]"
                          : "text-[var(--color-text-secondary)]"
                      }`}
                      strokeWidth={isActive ? 2.25 : 1.75}
                    />
                    <span>{label}</span>
                  </span>
                  {badge && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        isActive
                          ? "bg-[var(--color-brand-primary)] text-[var(--color-text-primary)]"
                          : "bg-[var(--color-surface-canvas)] text-[var(--color-text-secondary)]"
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-1.5 border-t border-[var(--color-border-subtle)] pt-3">
          <button
            type="button"
            onClick={handleReset}
            className="flex w-full cursor-pointer items-center gap-2.5 rounded-[var(--radius-button)] px-3 py-2 text-left text-caption-micro text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-surface-canvas)] hover:text-[var(--color-text-primary)]"
          >
            <RotateCcw className="size-3.5" />
            <span>Reiniciar datos demo</span>
          </button>
        </div>
      </aside>

      {/* Contenido principal responsivo */}
      <div className="relative flex min-w-0 flex-1 flex-col bg-[var(--color-surface-canvas)]">
        <div className="mx-auto flex w-full max-w-[960px] flex-1 flex-col">
          {children}
        </div>

        {/* Toast global con acción Deshacer */}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-[84px] left-1/2 z-40 flex w-[calc(100%-32px)] max-w-[420px] -translate-x-1/2 items-center justify-between gap-3 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-text-primary)] px-4 py-3 text-white shadow-lg md:bottom-6"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="size-4 shrink-0 text-[var(--color-brand-primary)]" />
              <span className="text-item-subtexto font-medium text-white">
                {toast.message}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {toast.undoLabel && (
                <button
                  type="button"
                  onClick={handleToastUndo}
                  className="cursor-pointer rounded-[6px] bg-white/15 px-2.5 py-1 text-caption-micro font-semibold text-[var(--color-brand-soft)] hover:bg-white/25"
                >
                  {toast.undoLabel}
                </button>
              )}
              <button
                type="button"
                onClick={clearToast}
                aria-label="Cerrar notificación"
                className="cursor-pointer rounded-[6px] p-1 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <X className="size-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
