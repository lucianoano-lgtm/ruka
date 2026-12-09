"use client";

import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { useRukaStore } from "@/store/useRukaStore";

export default function PerfilGuardadoPage() {
  const { householdName } = useRukaStore();

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Ajustes" leftHref="/ajustes" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Cambios guardados</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            La configuración que acabas de editar ya está actualizada.
          </p>
        </div>

        <InfoCard
          tone="destacado"
          title="✓ Todo listo"
          message="Tus datos de perfil y cuenta bancaria se actualizaron correctamente."
        />

        <InfoCard
          tone="neutro"
          title="Tu hogar sigue en orden"
          message="Los cambios aplican de inmediato para futuros gastos y transferencias."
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
