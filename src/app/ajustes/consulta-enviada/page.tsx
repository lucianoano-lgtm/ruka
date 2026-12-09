"use client";

import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { useRukaStore } from "@/store/useRukaStore";

export default function ConsultaEnviadaPage() {
  const { householdName, profile } = useRukaStore();

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Ajustes" leftHref="/ajustes" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Consulta enviada</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Tu mensaje de ayuda quedó registrado.
          </p>
        </div>

        <InfoCard
          tone="destacado"
          title="✓ Recibimos tu consulta"
          message="Número de referencia #RK-2048"
        />

        <InfoCard
          tone="neutro"
          title="Te responderemos por correo"
          message={`Enviaremos una respuesta a ${profile.email} en menos de 24 horas.`}
        />

        <InfoCard
          tone="neutro"
          title="Mientras tanto"
          message="Puedes seguir usando todas las funciones de tu hogar con normalidad."
        />

        <div className="mt-auto pt-2">
          <Button href="/ajustes" variant="primary">
            Volver a ajustes
          </Button>
        </div>
      </div>

      <BottomBar active="ajustes" />
    </div>
  );
}
