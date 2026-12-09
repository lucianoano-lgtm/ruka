"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { InfoCard } from "@/components/ui/InfoCard";
import { useRukaStore } from "@/store/useRukaStore";

export default function UnirseHogarPage() {
  const router = useRouter();
  const { householdName, inviteCode } = useRukaStore();
  const [code, setCode] = useState(inviteCode);

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Escanear" leftHref="/acceso/escanear-qr" rightLabel="Invitación" />

      <div className="flex flex-1 flex-col justify-between overflow-y-auto">
        <div className="flex flex-col gap-4 px-4 pt-5">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-h1-pantalla">Únete a {householdName}</h1>
            <p className="text-item-subtexto text-[var(--color-text-secondary)]">
              Revisa el hogar antes de confirmar tu incorporación.
            </p>
          </div>

          <FormField
            label="Código de invitación"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />

          <InfoCard
            tone="destacado"
            title={`${householdName} · Plan Hogar`}
            message="Administrado por Sofía Martínez · 2 de 5 cupos ocupados."
          />

          <InfoCard
            tone="neutro"
            title="Compartirás con tu hogar"
            message="Turnos semanales, resumen de gastos compartidos y lista de despensa."
          />

          <p className="text-caption-micro text-[var(--color-text-secondary)]">
            Si el código vence o el hogar no tiene cupos, podrás solicitar uno nuevo a quien administra.
          </p>
        </div>

        <div className="flex flex-col gap-2 px-4 pb-6 pt-4">
          <Button variant="primary" onClick={() => router.push("/acceso/miembros-confirmados")}>
            Confirmar incorporación
          </Button>
          <Button href="/acceso/escanear-qr" variant="secondary">
            Usar otro código
          </Button>
        </div>
      </div>
    </div>
  );
}
