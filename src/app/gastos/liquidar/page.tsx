"use client";

import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { formatCLP, getCurrentUserFirstName, useRukaStore } from "@/store/useRukaStore";

export default function LiquidarDeudaPage() {
  const { householdName, pendingDebtAmount, profile, showToast } = useRukaStore();
  const firstName = getCurrentUserFirstName(profile.name);

  const handleCopy = async () => {
    const text = `${profile.name}\n${profile.bank} · ${profile.accountType}\nRUT: ${profile.rut}\nN°: ${profile.accountNumber}\nMonto: ${formatCLP(pendingDebtAmount)}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore clipboard errors
    }
    showToast("Datos bancarios copiados al portapapeles");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Gastos" leftHref="/gastos" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-6 pt-5 md:px-8 md:py-6">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Liquida tu deuda</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Copia los datos y realiza la transferencia desde tu banco.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex flex-col justify-center gap-1.5 rounded-[var(--radius-card)] bg-[var(--color-brand-soft)] p-5">
            <p className="text-display-armonia text-[var(--color-text-primary)]">
              {formatCLP(pendingDebtAmount)}
            </p>
            <p className="text-item-subtexto text-[var(--color-text-secondary)]">
              Carlos → {firstName} · Saldo pendiente
            </p>
          </div>

          <div className="flex flex-col gap-2 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-white p-4">
            <p className="text-h2-seccion text-[var(--color-text-primary)]">{profile.name}</p>
            <div className="text-item-subtexto space-y-0.5 text-[var(--color-text-secondary)]">
              <p>{profile.bank} · {profile.accountType}</p>
              <p>RUT: {profile.rut}</p>
              <p>Cuenta: {profile.accountNumber}</p>
              <p>Correo: {profile.email}</p>
            </div>
            <p className="text-caption-micro pt-1 text-[var(--color-text-secondary)]">
              Datos ficticios para revisión. No transferir.
            </p>
          </div>
        </div>

        <InfoCard
          tone="neutro"
          title="Ruka no realiza la transferencia"
          message="Una vez hecha desde tu banco, sube el comprobante para confirmar."
        />

        <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row">
          <Button variant="primary" onClick={handleCopy}>
            Copiar datos bancarios
          </Button>
          <Button href="/gastos/subir-comprobante" variant="secondary">
            Ya transferí · Subir comprobante
          </Button>
        </div>
      </div>

      <BottomBar active="gastos" />
    </div>
  );
}
