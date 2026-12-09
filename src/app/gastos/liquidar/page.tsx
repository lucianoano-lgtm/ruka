"use client";

import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { COUNTERPART_BANK, counterpart, formatCLP, getCurrentUserFirstName, saldo, useRukaStore } from "@/store/useRukaStore";

export default function LiquidarDeudaPage() {
  const { householdName, showToast } = useRukaStore();
  const ruka = useRukaStore();
  const me = getCurrentUserFirstName(ruka.profile.name);
  const { other, amount } = saldo(ruka);
  const otherFull = counterpart(ruka).name;

  const handleCopy = async () => {
    const text = `${otherFull}\n${COUNTERPART_BANK.bank} · ${COUNTERPART_BANK.accountType}\nRUT: ${COUNTERPART_BANK.rut}\nN°: ${COUNTERPART_BANK.accountNumber}\nMonto: ${formatCLP(amount)}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore clipboard errors
    }
    showToast(`Copiamos los datos de ${other}`);
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Gastos" leftHref="/gastos" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-6 pt-5 md:px-8 md:py-6">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Págale a {other}</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Copia sus datos, transfiere desde tu banco y después sube el comprobante.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex flex-col justify-center gap-1.5 rounded-[var(--radius-card)] bg-[var(--color-brand-soft)] p-5">
            <p className="text-display-armonia text-[var(--color-text-primary)]">
              {formatCLP(amount)}
            </p>
            <p className="text-item-subtexto text-[var(--color-text-secondary)]">
              {me} → {other} · lo que falta para quedar a mano
            </p>
          </div>

          <div className="flex flex-col gap-2 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-white p-4">
            <p className="text-h2-seccion text-[var(--color-text-primary)]">{otherFull}</p>
            <div className="text-item-subtexto space-y-0.5 text-[var(--color-text-secondary)]">
              <p>{COUNTERPART_BANK.bank} · {COUNTERPART_BANK.accountType}</p>
              <p>RUT: {COUNTERPART_BANK.rut}</p>
              <p>Cuenta: {COUNTERPART_BANK.accountNumber}</p>
            </div>
          </div>
        </div>

        <InfoCard
          tone="neutro"
          title="La transferencia la haces tú"
          message="Ruka solo lleva la cuenta: la plata se mueve desde tu banco."
        />

        <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row">
          <Button variant="primary" onClick={handleCopy}>
            Copiar datos de {other}
          </Button>
          <Button href="/gastos/subir-comprobante" variant="secondary">
            Ya transferí · Subir comprobante
          </Button>
        </div>
      </div>

    </div>
  );
}
