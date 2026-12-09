"use client";

import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { useRukaStore } from "@/store/useRukaStore";

export default function MiembrosConfirmadosPage() {
  const { householdName, members } = useRukaStore();

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Invitación" leftHref="/acceso/generar-qr" rightLabel={householdName} />

      <div className="flex flex-1 flex-col justify-between overflow-y-auto">
        <div className="flex flex-col gap-4 px-4 pt-5">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-h1-pantalla">Tu hogar está listo</h1>
            <p className="text-item-subtexto text-[var(--color-text-secondary)]">
              Ya pueden empezar a organizar la convivencia en {householdName}.
            </p>
          </div>

          <InfoCard
            tone="destacado"
            title="✓ Plan Hogar activo"
            message={`${members.length} de 5 cupos ocupados · Todo sincronizado.`}
          />

          {members.map((m) => (
            <InfoCard
              key={m.id}
              tone="neutro"
              title={m.name}
              message={`${m.role} · ${m.email}`}
            />
          ))}

          <InfoCard
            tone="neutro"
            title="El siguiente paso es compartir"
            message="Registra tu primer gasto, revisa los turnos de la semana o actualiza la despensa."
          />
        </div>

        <div className="flex flex-col gap-2 px-4 pb-6 pt-4">
          <Button href="/inicio" variant="primary">
            Ir al inicio
          </Button>
          <Button href="/acceso/generar-qr" variant="secondary">
            Invitar a otra persona
          </Button>
        </div>
      </div>
    </div>
  );
}
