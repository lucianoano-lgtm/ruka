"use client";

import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { formatCLP, getCurrentUserFirstName, useRukaStore } from "@/store/useRukaStore";

export default function GastosResumenPage() {
  const { householdName, profile, pendingDebtAmount, debtStatus, expenses } = useRukaStore();
  const firstName = getCurrentUserFirstName(profile.name);

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="Gastos" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-6 pt-5 md:px-8 md:py-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-h1-pantalla">Cuentas claras</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Saldos compartidos y acceso directo a registrar un gasto.
          </p>
        </div>

        {/* Saldo principal */}
        <div className="flex flex-col gap-1.5 rounded-[var(--radius-card)] bg-[var(--color-brand-soft)] p-5">
          <p className="text-label-chip text-[var(--color-text-secondary)]">
            {debtStatus === "confirmado" ? "Saldo al día" : `A recibir por ${firstName}`}
          </p>
          <p className="text-display-armonia text-[var(--color-text-primary)]">
            {formatCLP(pendingDebtAmount)}
          </p>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            {debtStatus === "confirmado"
              ? "No hay transferencias pendientes en este momento."
              : debtStatus === "comprobante_enviado"
              ? "Comprobante enviado por Carlos · Pendiente de confirmar."
              : `Carlos debe transferir ${formatCLP(pendingDebtAmount)}`}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          <InfoCard
            tone="neutro"
            title={`${expenses.length} cuentas registradas`}
            message="Incluye compras compartidas, servicios básicos y gastos del hogar."
          />

          <InfoCard
            tone="neutro"
            title="Ver resumen de cuentas  ›"
            message="Consulta el desglose de cada gasto publicado, borradores y porcentajes."
            href="/gastos/detalle"
          />

          <InfoCard
            tone="neutro"
            className="md:col-span-2"
            title={
              debtStatus === "comprobante_enviado"
                ? "Revisar comprobante recibido  ›"
                : "Liquidar deudas  ›"
            }
            message={
              debtStatus === "comprobante_enviado"
                ? "Carlos adjuntó un comprobante para tu validación."
                : "Copia los datos bancarios y sube el comprobante de transferencia."
            }
            href={
              debtStatus === "comprobante_enviado"
                ? "/gastos/revisar-comprobante"
                : "/gastos/liquidar"
            }
          />
        </div>

        <p className="text-caption-micro text-[var(--color-text-secondary)]">
          El flujo de transferencia se muestra desde la vista de liquidación.
        </p>

        <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row">
          <Button href="/gastos/prorrateo" variant="primary">
            Registrar nuevo gasto
          </Button>
          <Button href="/gastos/liquidar" variant="secondary">
            Liquidar deudas
          </Button>
        </div>
      </div>

      <BottomBar active="gastos" />
    </div>
  );
}
