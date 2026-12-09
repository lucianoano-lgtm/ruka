"use client";

import { useRouter } from "next/navigation";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { formatCLP, getCurrentUserFirstName, saldo, useRukaStore } from "@/store/useRukaStore";

export default function ComprobanteAdjuntoPage() {
  const router = useRouter();
  const { householdName, attachedReceiptName, submitReceipt } = useRukaStore();
  const ruka = useRukaStore();
  const me = getCurrentUserFirstName(ruka.profile.name);
  const { other, amount } = saldo(ruka);

  const handleSend = () => {
    submitReceipt();
    router.push("/gastos/comprobante-enviado");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader
        leftLabel="‹ Subir"
        leftHref="/gastos/subir-comprobante"
        rightLabel={householdName}
      />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Revisa antes de enviar</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Comprueba que el adjunto corresponde a esta transferencia.
          </p>
        </div>

        <InfoCard
          tone="destacado"
          title={attachedReceiptName ?? "transferencia_depto402.pdf"}
          message="Revisa que se vean el monto, la fecha y a quién transferiste."
        />

        <InfoCard
          tone="neutro"
          title="Resumen de la transferencia"
          message={`${me} → ${other} · ${formatCLP(amount)}`}
        />

        <InfoCard
          tone="neutro"
          title="El saldo seguirá pendiente"
          message={`Se descuenta cuando ${other} confirme que le llegó.`}
        />

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button variant="primary" onClick={handleSend}>
            Enviar comprobante
          </Button>
          <Button href="/gastos/subir-comprobante" variant="secondary">
            Cambiar archivo
          </Button>
        </div>
      </div>

    </div>
  );
}
