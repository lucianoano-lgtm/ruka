"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { formatCLP, useRukaStore } from "@/store/useRukaStore";

export default function RevisarComprobantePage() {
  const router = useRouter();
  const {
    householdName,
    pendingDebtAmount,
    attachedReceiptName,
    confirmPaymentReceived,
  } = useRukaStore();
  const [verified, setVerified] = useState(true);

  const handleConfirm = () => {
    if (!verified) return;
    confirmPaymentReceived();
    router.push("/gastos/pago-confirmado");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Gastos" leftHref="/gastos" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Revisa la transferencia</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Comprueba la recepción en tu banco antes de confirmar.
          </p>
        </div>

        <InfoCard
          tone="neutro"
          title={`Carlos → Sofía · ${formatCLP(pendingDebtAmount)}`}
          message="Transferencia bancaria"
        />

        <InfoCard
          tone="neutro"
          title={attachedReceiptName ?? "transferencia_depto402.pdf"}
          message="Comprobante adjunto por Carlos"
        />

        <button
          type="button"
          onClick={() => setVerified((v) => !v)}
          className={`flex cursor-pointer flex-col gap-1.5 rounded-[var(--radius-card)] p-4 text-left transition-colors ${
            verified
              ? "bg-[var(--color-brand-soft)]"
              : "border border-[var(--color-border-subtle)] bg-white"
          }`}
        >
          <p className="text-item-titulo text-[var(--color-text-primary)]">
            {verified ? "✓ " : "○ "}Verifiqué el abono en mi banco
          </p>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Confirmo que el monto ya se encuentra disponible en mi cuenta.
          </p>
        </button>

        <p className="text-caption-micro text-[var(--color-text-secondary)]">
          Al confirmar, se descontarán {formatCLP(pendingDebtAmount)} del saldo pendiente.
        </p>

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button variant="primary" disabled={!verified} onClick={handleConfirm}>
            Confirmar recepción
          </Button>
          <Button href="/gastos" variant="secondary">
            Volver sin confirmar
          </Button>
        </div>
      </div>

      <BottomBar active="gastos" />
    </div>
  );
}
