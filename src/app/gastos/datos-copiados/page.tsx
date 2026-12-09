"use client";

import { useState } from "react";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { COUNTERPART_BANK, counterpart, formatCLP, saldo, useRukaStore } from "@/store/useRukaStore";

export default function DatosCopiadosPage() {
  const { householdName } = useRukaStore();
  const ruka = useRukaStore();
  const { other, amount } = saldo(ruka);
  const otherFull = counterpart(ruka).name;
  const [copiedAgain, setCopiedAgain] = useState(false);

  const handleCopyAgain = async () => {
    try {
      await navigator.clipboard.writeText(`${otherFull} · ${COUNTERPART_BANK.bank} · RUT ${COUNTERPART_BANK.rut} · N° ${COUNTERPART_BANK.accountNumber}`);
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
          <h1 className="text-h1-pantalla">Págale a {other}</h1>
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
          <p className="text-h2-seccion text-[var(--color-text-primary)]">{otherFull}</p>
          <div className="text-item-subtexto space-y-0.5 text-[var(--color-text-secondary)]">
            <p>{COUNTERPART_BANK.bank} · {COUNTERPART_BANK.accountType}</p>
            <p>RUT: {COUNTERPART_BANK.rut}</p>
            <p>Cuenta: {COUNTERPART_BANK.accountNumber}</p>
          </div>
          <p className="text-caption-micro pt-1 text-[var(--color-text-secondary)]">
            Datos ficticios para revisión. No transferir.
          </p>
        </div>

        <InfoCard
          tone="neutro"
          title={`Monto: ${formatCLP(amount)}`}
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

    </div>
  );
}
