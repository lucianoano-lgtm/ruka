"use client";

import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { HarmonyIndex } from "@/components/ui/HarmonyIndex";
import { InfoCard } from "@/components/ui/InfoCard";
import { harmonyStats } from "@/lib/tareas";
import { useRukaStore } from "@/store/useRukaStore";

export default function DetalleArmoniaPage() {
  const { householdName, tasks, baseCompletedTasks, baseTotalTasks, members } = useRukaStore();
  const names = members.map((m) => m.name.split(" ")[0]);
  const namesText =
    names.length > 1 ? `${names.slice(0, -1).join(", ")} y ${names[names.length - 1]}` : names[0] ?? "el hogar";

  const {
    completed: completedTasks,
    total: totalTasks,
    pct: progressPct,
  } = harmonyStats(tasks, baseCompletedTasks, baseTotalTasks);

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Inicio" leftHref="/inicio" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Índice de Armonía</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Una señal para conversar, no para competir.
          </p>
        </div>

        <div className="flex flex-col items-center gap-2 rounded-[var(--radius-card)] bg-[var(--color-brand-soft)] p-4">
          <HarmonyIndex progress={progressPct} size="regular" />
          <p className="text-item-titulo text-[var(--color-text-primary)]">
            {progressPct}% de cumplimiento a tiempo
          </p>
        </div>

        <InfoCard
          tone="neutro"
          title="Así se calcula"
          message="Considera las tareas completadas dentro de su plazo semanal dividido por el total de turnos asignados al hogar."
        />

        <InfoCard
          tone="neutro"
          title="Lo que cuenta esta semana"
          message={`${completedTasks} tareas completadas a tiempo de ${totalTasks} programadas entre ${namesText}.`}
        />

        <InfoCard
          tone="destacado"
          title="El hogar es un equipo"
          message="Si una semana está pesada, pueden reasignar turnos o sumar una nueva tarea compartida."
        />

        <div className="mt-auto pt-2">
          <Button href="/inicio/turnos" variant="primary">
            Revisar turnos
          </Button>
        </div>
      </div>

    </div>
  );
}
