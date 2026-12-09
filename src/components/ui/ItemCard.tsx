"use client";

import { Trash2 } from "lucide-react";
import { StepperButton } from "./StepperButton";

export type StockStatus = "lleno" | "bajo" | "agotado";

export function getStockStatus(quantity: number): StockStatus {
  if (quantity <= 0) return "agotado";
  if (quantity === 1) return "bajo";
  return "lleno";
}

const statusColorMap: Record<StockStatus, string> = {
  lleno: "bg-[var(--color-status-lleno)]",
  bajo: "bg-[var(--color-status-bajo)]",
  agotado: "bg-[var(--color-status-agotado)]",
};

const statusLabelMap: Record<StockStatus, string> = {
  lleno: "Lleno",
  bajo: "Bajo",
  agotado: "AGOTADO",
};

interface ItemCardProps {
  name: string;
  quantity: number;
  unitLabel: string;
  location: string;
  onIncrement?: () => void;
  onDecrement?: () => void;
  onDelete?: () => void;
}

export function ItemCard({
  name,
  quantity,
  unitLabel,
  location,
  onIncrement,
  onDecrement,
  onDelete,
}: ItemCardProps) {
  const status = getStockStatus(quantity);

  return (
    <div className="flex w-full flex-col gap-[12px] rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-[16px]">
      <div className="flex w-full items-start gap-[12px]">
        <div
          className={`mt-1 size-[12px] shrink-0 rounded-[3px] ${statusColorMap[status]}`}
          title={`Estado: ${statusLabelMap[status]}`}
        />
        <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-item-titulo text-[var(--color-text-primary)]">{name}</p>
            <span
              className={`shrink-0 rounded-full px-2 py-0.5 text-caption-micro ${
                status === "lleno"
                  ? "bg-emerald-50 text-[var(--color-status-lleno)]"
                  : status === "bajo"
                  ? "bg-amber-50 text-[var(--color-status-bajo)]"
                  : "bg-red-50 text-[var(--color-status-agotado)]"
              }`}
            >
              {statusLabelMap[status]}
            </span>
          </div>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            {quantity === 0
              ? `Cant: 0 · AGOTADO`
              : `Cant: ${quantity} ${unitLabel}${location ? ` · ${location}` : ""}`}
          </p>
        </div>
      </div>

      <div className="flex w-full items-center justify-between">
        {onDelete ? (
          <button
            type="button"
            onClick={onDelete}
            aria-label={`Eliminar ${name}`}
            className="flex size-[32px] items-center justify-center rounded-[var(--radius-button)] text-[var(--color-text-secondary)] transition-colors hover:bg-red-50 hover:text-[var(--color-status-agotado)] cursor-pointer"
          >
            <Trash2 className="size-4" />
          </button>
        ) : (
          <span />
        )}

        <div className="flex items-center gap-[12px]">
          <StepperButton
            action="restar"
            disabled={quantity <= 0}
            onClick={onDecrement}
          />
          <span className="min-w-[20px] text-center text-item-titulo text-[var(--color-text-primary)]">
            {quantity}
          </span>
          <StepperButton action="sumar" onClick={onIncrement} />
        </div>
      </div>
    </div>
  );
}
