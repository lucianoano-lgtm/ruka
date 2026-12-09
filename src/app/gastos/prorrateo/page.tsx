"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { CategoryChip } from "@/components/ui/CategoryChip";
import { FormField } from "@/components/ui/FormField";
import { InfoCard } from "@/components/ui/InfoCard";
import { formatCLP, getCurrentUserFirstName, useRukaStore } from "@/store/useRukaStore";

const quickSplits = [50, 60, 70, 80];
const expenseCategories = ["Supermercado", "Servicios", "Hogar", "Otros"];

export default function ProrrateoPersonalizadoPage() {
  const router = useRouter();
  const {
    householdName,
    profile,
    members,
    draftSplitSofiaPct,
    setDraftSplit,
    publishExpense,
  } = useRukaStore();

  const currentFirstName = getCurrentUserFirstName(profile.name);
  const [title, setTitle] = useState("Supermercado Lider - Compra del mes");
  const [amountStr, setAmountStr] = useState("45000");
  const [category, setCategory] = useState("Supermercado");
  const [paidBy, setPaidBy] = useState(currentFirstName);

  const amount = Math.max(0, Number(amountStr.replace(/\D/g, "")) || 0);
  const otherPct = 100 - draftSplitSofiaPct;
  const otherAmount = Math.round((amount * otherPct) / 100);

  const handlePublish = () => {
    publishExpense(title || "Gasto compartido", amount, category, false, paidBy);
    router.push("/gastos/cobro-publicado");
  };

  const handleDraft = () => {
    publishExpense(title || "Borrador de gasto", amount, category, true, paidBy);
    router.push("/gastos/borrador");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Gastos" leftHref="/gastos" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-6 pt-5 md:px-8 md:py-6">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Registrar y repartir gasto</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Distribuye los {formatCLP(amount)} del gasto. Los porcentajes suman 100%.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          <FormField
            label="Descripción del gasto"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <FormField
            label="Monto total (CLP)"
            type="number"
            value={amountStr}
            onChange={(e) => setAmountStr(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <span className="text-label-chip text-[var(--color-text-primary)]">
              Categoría
            </span>
            <div className="flex flex-wrap gap-2">
              {expenseCategories.map((cat) => (
                <CategoryChip
                  key={cat}
                  label={cat}
                  active={category === cat}
                  onClick={() => setCategory(cat)}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-label-chip text-[var(--color-text-primary)]">
              Pagado por
            </span>
            <div className="flex flex-wrap gap-2">
              {members.map((m) => {
                const name = m.name.split(/\s+/)[0];
                return (
                  <CategoryChip
                    key={m.id}
                    label={name}
                    active={paidBy === name}
                    onClick={() => setPaidBy(name)}
                  />
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-label-chip text-[var(--color-text-primary)]">
            Atajos de reparto ({paidBy} / Hogar)
          </span>
          <div className="flex flex-wrap gap-2">
            {quickSplits.map((pct) => (
              <CategoryChip
                key={pct}
                label={`${pct} / ${100 - pct}`}
                active={draftSplitSofiaPct === pct}
                onClick={() => setDraftSplit(pct)}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <FormField
            label={`${paidBy} · pagador/a (%)`}
            type="number"
            min={0}
            max={100}
            value={String(draftSplitSofiaPct)}
            onChange={(e) => {
              const v = Math.max(0, Math.min(100, Number(e.target.value) || 0));
              setDraftSplit(v);
            }}
          />
          <FormField
            label="Resto del hogar (%)"
            type="number"
            min={0}
            max={100}
            value={String(otherPct)}
            onChange={(e) => {
              const v = Math.max(0, Math.min(100, Number(e.target.value) || 0));
              setDraftSplit(100 - v);
            }}
          />
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <InfoCard
            tone="destacado"
            title="✓ 100% distribuido"
            message={`${paidBy} ${draftSplitSofiaPct}% · Resto del hogar ${otherPct}%`}
          />

          <InfoCard
            tone="neutro"
            title={`Por transferir a ${paidBy}: ${formatCLP(otherAmount)}`}
            message="Este monto se sumará al saldo pendiente cuando publiques el cobro."
          />
        </div>

        <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row">
          <Button variant="primary" onClick={handlePublish}>
            Publicar gasto
          </Button>
          <Button variant="secondary" onClick={() => setDraftSplit(50)}>
            Volver a 50 / 50
          </Button>
          <Button variant="ghost" onClick={handleDraft}>
            Guardar como borrador
          </Button>
        </div>
      </div>

      <BottomBar active="gastos" />
    </div>
  );
}
