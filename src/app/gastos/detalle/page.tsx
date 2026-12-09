"use client";

import { useState } from "react";
import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { CategoryChip } from "@/components/ui/CategoryChip";
import { InfoCard } from "@/components/ui/InfoCard";
import { formatCLP, useRukaStore } from "@/store/useRukaStore";

type FilterType = "todos" | "publicado" | "borrador";

export default function DetalleGastoPage() {
  const { householdName, expenses, publishDraftExpense, showToast } = useRukaStore();
  const [filter, setFilter] = useState<FilterType>("todos");

  const filteredExpenses = expenses.filter((e) =>
    filter === "todos" ? true : e.status === filter
  );

  const handlePublishDraft = (id: string, title: string) => {
    publishDraftExpense(id);
    showToast(`Gasto publicado: ${title}`);
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Gastos" leftHref="/gastos" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-6 pt-5 md:px-8 md:py-6">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Resumen de cuentas</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            {expenses.length} gastos registrados en {householdName}.
          </p>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          <CategoryChip
            label="Todos"
            count={expenses.length}
            active={filter === "todos"}
            onClick={() => setFilter("todos")}
          />
          <CategoryChip
            label="Publicados"
            count={expenses.filter((e) => e.status === "publicado").length}
            active={filter === "publicado"}
            onClick={() => setFilter("publicado")}
          />
          <CategoryChip
            label="Borradores"
            count={expenses.filter((e) => e.status === "borrador").length}
            active={filter === "borrador"}
            onClick={() => setFilter("borrador")}
          />
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {filteredExpenses.length > 0 ? (
            filteredExpenses.map((expense) => {
              const payerShare = Math.round((expense.amount * expense.sofiaPct) / 100);
              const otherShare = expense.amount - payerShare;
              return (
                <div
                  key={expense.id}
                  className="flex flex-col justify-between gap-3 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-white p-4"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-item-titulo text-[var(--color-text-primary)]">
                        {expense.title}
                      </p>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-caption-micro ${
                          expense.status === "borrador"
                            ? "bg-amber-50 text-[var(--color-status-bajo)]"
                            : "bg-emerald-50 text-[var(--color-status-lleno)]"
                        }`}
                      >
                        {expense.status === "borrador" ? "Borrador" : "Publicado"}
                      </span>
                    </div>
                    <p className="text-h2-seccion text-[var(--color-text-primary)]">
                      {formatCLP(expense.amount)}
                    </p>
                    <p className="text-item-subtexto text-[var(--color-text-secondary)]">
                      Pagó {expense.paidBy} · {expense.category}
                    </p>
                    <p className="text-caption-micro text-[var(--color-text-secondary)]">
                      Reparto: {expense.paidBy} {expense.sofiaPct}% ({formatCLP(payerShare)}) · Hogar {expense.carlosPct}% ({formatCLP(otherShare)})
                    </p>
                  </div>

                  {expense.status === "borrador" && (
                    <Button
                      variant="secondary"
                      onClick={() => handlePublishDraft(expense.id, expense.title)}
                    >
                      Publicar borrador ahora
                    </Button>
                  )}
                </div>
              );
            })
          ) : (
            <InfoCard
              tone="neutro"
              className="md:col-span-2"
              title="Sin gastos en esta vista"
              message="No hay cuentas que coincidan con el filtro seleccionado."
            />
          )}
        </div>

        <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row">
          <Button href="/gastos/prorrateo" variant="primary">
            Registrar nuevo gasto
          </Button>
          <Button href="/gastos" variant="secondary">
            Volver a gastos
          </Button>
        </div>
      </div>

      <BottomBar active="gastos" />
    </div>
  );
}
