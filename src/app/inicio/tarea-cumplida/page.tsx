"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { HarmonyIndex } from "@/components/ui/HarmonyIndex";
import { InfoCard } from "@/components/ui/InfoCard";
import { TaskRow } from "@/components/ui/TaskRow";
import { useRukaStore } from "@/store/useRukaStore";

function TareaCumplidaContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const fromTurnos = searchParams.get("from") === "turnos";

  const backHref = fromTurnos ? "/inicio/turnos" : "/inicio";
  const backHeaderLabel = fromTurnos ? "‹ Turnos" : "‹ Inicio";
  const backButtonLabel = fromTurnos ? "Volver a turnos" : "Volver al inicio";

  const {
    householdName,
    tasks,
    baseCompletedTasks,
    baseTotalTasks,
    lastCompletedTaskId,
    toggleTaskComplete,
  } = useRukaStore();

  const completedTask =
    tasks.find((t) => t.id === lastCompletedTaskId) ??
    tasks.find((t) => t.completed) ??
    tasks[0];

  const completedInSession = tasks.filter((t) => t.completed).length;
  const totalTasks = baseTotalTasks + Math.max(0, tasks.length - 3);
  const completedTasks = baseCompletedTasks + completedInSession;
  const progressPct = Math.min(100, Math.round((completedTasks / totalTasks) * 100));
  const pendingOthers = tasks.filter((t) => !t.completed).slice(0, 2);

  const handleUndo = () => {
    if (completedTask && completedTask.completed) {
      toggleTaskComplete(completedTask.id);
    }
    router.push(backHref);
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel={backHeaderLabel} leftHref={backHref} rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-6 pt-5 md:px-8 md:py-6">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Una tarea menos</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            El cambio ya está reflejado para todo el hogar.
          </p>
        </div>

        <InfoCard
          tone="destacado"
          title="✓ Tarea marcada como cumplida"
          message="Tu índice semanal se actualizó automáticamente."
        />

        {completedTask && (
          <TaskRow
            title={completedTask.title}
            subtitle={`Completada hoy · ${completedTask.assignee}`}
            completed
          />
        )}

        <div className="flex items-center gap-4 rounded-[var(--radius-card)] bg-[var(--color-brand-soft)] p-4">
          <HarmonyIndex progress={progressPct} size="compacto" />
          <div className="flex flex-col gap-1">
            <p className="text-item-titulo text-[var(--color-text-primary)]">
              Así queda esta semana
            </p>
            <p className="text-item-subtexto text-[var(--color-text-secondary)]">
              {completedTasks} realizadas a tiempo · {tasks.filter((t) => !t.completed).length} pendientes
            </p>
          </div>
        </div>

        {pendingOthers.map((t) => (
          <TaskRow
            key={t.id}
            title={t.title}
            subtitle={`${t.assignee} · ${t.dueLabel}`}
            completed={false}
          />
        ))}

        <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row">
          <Button href={backHref} variant="primary">
            {backButtonLabel}
          </Button>
          <Button variant="secondary" onClick={handleUndo}>
            Deshacer tarea cumplida
          </Button>
        </div>
      </div>

      <BottomBar active="inicio" />
    </div>
  );
}

export default function TareaCumplidaPage() {
  return (
    <Suspense fallback={<div className="flex flex-1 bg-[var(--color-surface-canvas)]" />}>
      <TareaCumplidaContent />
    </Suspense>
  );
}
