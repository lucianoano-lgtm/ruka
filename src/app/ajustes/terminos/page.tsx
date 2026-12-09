"use client";

import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { useRukaStore } from "@/store/useRukaStore";

export default function TerminosPage() {
  const { householdName } = useRukaStore();

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader
        leftLabel="‹ Privacidad"
        leftHref="/ajustes/privacidad"
        rightLabel={householdName}
      />

      <div className="flex flex-1 flex-col gap-3.5 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Términos y condiciones</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Propuesta de estructura. Requiere revisión legal antes de producción.
          </p>
        </div>

        <InfoCard
          tone="neutro"
          title="1. Uso de tu hogar"
          message="Ruka organiza turnos, despensa y saldos compartidos entre integrantes invitados."
        />

        <InfoCard
          tone="neutro"
          title="2. Transferencias y comprobantes"
          message="Los pagos se realizan fuera de Ruka, directamente entre cuentas bancarias."
        />

        <InfoCard
          tone="neutro"
          title="3. Datos y privacidad"
          message="Tus datos son visibles únicamente para los integrantes activos de tu hogar."
        />

        <InfoCard
          tone="neutro"
          title="4. Planes, soporte y cancelación"
          message="Puedes cambiar de plan o abandonar un hogar en cualquier momento."
        />

        <div className="mt-auto pt-2">
          <Button href="/ajustes/privacidad" variant="primary">
            Entendido
          </Button>
        </div>
      </div>

      <BottomBar active="ajustes" />
    </div>
  );
}
