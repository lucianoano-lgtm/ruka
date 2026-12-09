"use client";

import { useState } from "react";
import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { formatCLP, useRukaStore } from "@/store/useRukaStore";

export default function DatosCopiadosPage() {
  const { householdName, pendingDebtAmount, profile } = useRukaStore();
  const [copiedAgain, setCopiedAgain] = useState(false);

  const handleCopyAgain = async () => {
    try {
      await navigator.clipboard.writeText(`${profile.name} - ${profile.bank} ${profile.rut}`);
    } catch {
      // ignore
    }
    setCopiedAgain(true);
    setTimeout(() => setCopiedAgain(false), 1800);
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Liquidar" leftHref="/gastos/liquidar" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-3.5 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Liquida tu deuda</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            La transferencia se realiza fuera de Ruka, desde tu banco.
          </p>
        </div>

        <InfoCard
          tone="destacado"
          title={copiedAgain ? "✓ Copiados nuevamente" : "✓ Datos copiados"}
          message="Pega los datos en la app de tu banco para transferir."
        />

        <div className="flex flex-col gap-2 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-white p-4">
          <p className="text-h2-seccion text-[var(--color-text-primary)]">{profile.name}</p>
          <div className="text-item-subtexto space-y-0.5 text-[var(--color-text-secondary)]">
            <p>{profile.bank} · {profile.accountType}</p>
            <p>RUT: {profile.rut}</p>
            <p>Cuenta: {profile.accountNumber}</p>
          </div>
          <p className="text-caption-micro pt-1 text-[var(--color-text-secondary)]">
            Datos ficticios para revisión. No transferir.
          </p>
        </div>

        <InfoCard
          tone="neutro"
          title={`Monto: ${formatCLP(pendingDebtAmount)}`}
          message="Vuelve aquí cuando tengas el comprobante descargado."
        />

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button href="/gastos/subir-comprobante" variant="primary">
            Ya transferí · Subir comprobante
          </Button>
          <Button variant="secondary" onClick={handleCopyAgain}>
            Copiar de nuevo
          </Button>
        </div>
      </div>

      <BottomBar active="gastos" />
    </div>
  );
}
