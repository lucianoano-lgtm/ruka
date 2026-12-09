"use client";

import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { formatCLP, getCurrentUserFirstName, useRukaStore } from "@/store/useRukaStore";

export default function CobroPublicadoPage() {
  const { householdName, profile, expenses } = useRukaStore();
  const latest = expenses[0];
  const payerName = latest?.paidBy ?? getCurrentUserFirstName(profile.name);
  const payerShare = latest ? Math.round((latest.amount * latest.sofiaPct) / 100) : 22500;
  const otherShare = latest ? latest.amount - payerShare : 22500;

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Gastos" leftHref="/gastos" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-6 pt-5 md:px-8 md:py-6">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Cobro publicado</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            El gasto ya está disponible para los integrantes de {householdName}.
          </p>
        </div>

        <InfoCard
          tone="destacado"
          title="✓ Gasto guardado y dividido"
          message={latest?.title ?? "Supermercado Lider - Compra del mes"}
        />

        <div className="flex flex-col gap-1.5 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-white p-4">
          <p className="text-display-armonia text-[var(--color-text-primary)]">
            {formatCLP(latest?.amount ?? 45000)}
          </p>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            {payerName} pagó el total
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <InfoCard
            tone="neutro"
            title={`${payerName} · ${formatCLP(payerShare)}`}
            message={`Corresponde al ${latest?.sofiaPct ?? 50}% asumido`}
          />

          <InfoCard
            tone="neutro"
            title={`Resto del hogar · ${formatCLP(otherShare)}`}
            message={`Corresponde al ${latest?.carlosPct ?? 50}% por transferir`}
          />
        </div>

        <p className="text-caption-micro text-[var(--color-text-secondary)]">
          La publicación no equivale al pago: el saldo pendiente se actualizará al confirmar la transferencia.
        </p>

        <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row">
          <Button href="/gastos/detalle" variant="primary">
            Ver resumen de cuentas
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
