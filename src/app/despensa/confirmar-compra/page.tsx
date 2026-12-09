"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { InfoCard } from "@/components/ui/InfoCard";
import { StepperButton } from "@/components/ui/StepperButton";
import { formatCLP, useRukaStore } from "@/store/useRukaStore";

function ConfirmarCompraContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const { householdName, shoppingList, confirmShoppingPurchase, publishExpense, showToast } =
    useRukaStore();

  const item = shoppingList.find((s) => s.id === id) ?? shoppingList[0];
  const [units, setUnits] = useState(2);
  const [shareAsExpense, setShareAsExpense] = useState(false);
  const [costStr, setCostStr] = useState("");

  const cost = Math.max(0, Number(costStr.replace(/\D/g, "")) || 0);

  const handleConfirm = () => {
    if (!item) return;
    confirmShoppingPurchase(item.id, units);
    if (shareAsExpense && cost > 0) {
      publishExpense(`Compra: ${item.name}`, cost, "Supermercado", false);
      showToast(`Compra registrada y gasto de ${formatCLP(cost)} publicado`);
    }
    router.push("/despensa/compra-confirmada");
  };

  return (
    <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-6 pt-5 md:px-8 md:py-6">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-h1-pantalla">¿Cuánto compraron?</h1>
        <p className="text-item-subtexto text-[var(--color-text-secondary)]">
          Confirma las unidades que ingresarán a la despensa de {householdName}.
        </p>
      </div>

      <InfoCard
        tone="neutro"
        title={item?.name ?? "Producto"}
        message={`Categoría: ${item?.category ?? "Despensa"}`}
      />

      <div className="flex items-center justify-between rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-white p-4">
        <span className="text-label-chip text-[var(--color-text-primary)]">
          Unidades compradas
        </span>
        <div className="flex items-center gap-3">
          <StepperButton
            action="restar"
            disabled={units <= 1}
            onClick={() => setUnits((u) => Math.max(1, u - 1))}
          />
          <span className="min-w-[24px] text-center text-h2-seccion">{units}</span>
          <StepperButton action="sumar" onClick={() => setUnits((u) => u + 1)} />
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-white p-4">
        <button
          type="button"
          onClick={() => setShareAsExpense((v) => !v)}
          className="flex cursor-pointer items-center justify-between gap-2 text-left"
        >
          <div className="flex flex-col gap-0.5">
            <span className="text-item-titulo text-[var(--color-text-primary)]">
              {shareAsExpense ? "✓ " : "○ "}Registrar también como gasto compartido
            </span>
            <span className="text-caption-micro text-[var(--color-text-secondary)]">
              Opcional: súmalo directo a Gastos para dividirlo con el hogar.
            </span>
          </div>
        </button>

        {shareAsExpense && (
          <FormField
            label="Monto pagado (CLP)"
            type="number"
            placeholder="Ej. 4500"
            value={costStr}
            onChange={(e) => setCostStr(e.target.value)}
          />
        )}
      </div>

      <InfoCard
        tone="destacado"
        title="Así quedará el inventario"
        message={`Se sumarán ${units} ${units === 1 ? "unidad" : "unidades"} y el estado pasará a ${
          units >= 2 ? "Lleno" : "Bajo"
        }.`}
      />

      <p className="text-caption-micro text-[var(--color-text-secondary)]">
        Al confirmar, el producto saldrá de la lista de pendientes.
      </p>

      <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row">
        <Button variant="primary" onClick={handleConfirm} disabled={!item}>
          Confirmar compra
        </Button>
        <Button href="/despensa/lista" variant="secondary">
          Cancelar
        </Button>
      </div>
    </div>
  );
}

export default function ConfirmarCompraPage() {
  const householdName = useRukaStore((s) => s.householdName);

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Lista" leftHref="/despensa/lista" rightLabel={householdName} />
      <Suspense fallback={<div className="p-4 text-item-subtexto">Cargando...</div>}>
        <ConfirmarCompraContent />
      </Suspense>
      <BottomBar active="despensa" />
    </div>
  );
}
