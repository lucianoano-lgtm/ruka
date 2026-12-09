"use client";

import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { useRukaStore } from "@/store/useRukaStore";

export default function TareaGuardadaPage() {
  const { householdName, tasks } = useRukaStore();
  const latest = tasks[tasks.length - 1];
  const pendingCount = tasks.filter((t) => !t.completed).length;

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Inicio" leftHref="/inicio" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Tarea programada</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            La nueva tarea ya está asignada y visible para tu hogar.
          </p>
        </div>

        <InfoCard
          tone="destacado"
          title={`✓ ${latest?.title ?? "Limpiar refrigerador"}`}
          message={`Asignada a ${latest?.assignee ?? "Sofía"} · ${latest?.dueLabel ?? "Esta semana"}`}
        />

        <InfoCard
          tone="neutro"
          title="Rotación automática semanal"
          message="Al terminar la semana, el turno rotará automáticamente entre los integrantes."
        />

        <InfoCard
          tone="neutro"
          title={`Ahora hay ${pendingCount} tareas pendientes`}
          message="Puedes marcarlas como cumplidas en cualquier momento desde Turnos."
        />

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button href="/inicio/turnos" variant="primary">
            Ver turnos
          </Button>
          <Button href="/inicio/nueva-tarea" variant="secondary">
            Crear otra tarea
          </Button>
        </div>
      </div>

      <BottomBar active="inicio" />
    </div>
  );
}
