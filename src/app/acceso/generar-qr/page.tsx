"use client";

import { useState } from "react";
import { QrCode, Copy, Check } from "lucide-react";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { useRukaStore } from "@/store/useRukaStore";

export default function GenerarQRPage() {
  const { householdName, inviteCode } = useRukaStore();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inviteCode);
    } catch {
      // ignore clipboard errors in restricted browsers
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Plan" leftHref="/acceso/plan" rightLabel="Paso 3 de 3" />

      <div className="flex flex-1 flex-col justify-between overflow-y-auto">
        <div className="flex flex-col gap-4 px-4 pt-5">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-h1-pantalla">Invita a tu hogar</h1>
            <p className="text-item-subtexto text-[var(--color-text-secondary)]">
              Comparte este QR o el código para que se sumen a {householdName}.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-white p-6">
            <div className="flex size-[168px] items-center justify-center rounded-[var(--radius-card)] bg-[var(--color-brand-soft)]">
              <QrCode className="size-[120px] text-[var(--color-text-primary)]" strokeWidth={1.5} />
            </div>
            <div className="flex flex-col items-center gap-1">
              <p className="text-caption-micro text-[var(--color-text-secondary)]">
                CÓDIGO DE INVITACIÓN
              </p>
              <p className="text-h2-seccion tracking-wider text-[var(--color-text-primary)]">
                {inviteCode}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--radius-button)] bg-[var(--color-brand-soft)] px-3.5 py-2 text-label-chip text-[var(--color-text-primary)] hover:bg-[var(--color-brand-primary)]/20"
            >
              {copied ? <Check className="size-4 text-[var(--color-status-lleno)]" /> : <Copy className="size-4" />}
              {copied ? "Código copiado" : "Copiar código"}
            </button>
          </div>

          <InfoCard
            tone="destacado"
            title="Cupos disponibles"
            message="Quedan 3 cupos libres en Plan Hogar para nuevas personas."
          />
        </div>

        <div className="flex flex-col gap-2 px-4 pb-6 pt-4">
          <Button href="/acceso/miembros-confirmados" variant="primary">
            Ver miembros confirmados
          </Button>
          <Button href="/inicio" variant="secondary">
            Saltar por ahora
          </Button>
        </div>
      </div>
    </div>
  );
}
