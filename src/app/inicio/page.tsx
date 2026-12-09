"use client";

import Link from "next/link";
import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { HarmonyIndex } from "@/components/ui/HarmonyIndex";
import { TaskRow } from "@/components/ui/TaskRow";
import { getCurrentUserFirstName, useRukaStore } from "@/store/useRukaStore";

export default function InicioDashboardPage() {
  const {
    householdName,
    profile,
    tasks,
    baseCompletedTasks,
    baseTotalTasks,
    toggleTaskComplete,
    showToast,
  } = useRukaStore();

  const firstName = getCurrentUserFirstName(profile.name);
  const completedInSession = tasks.filter((t) => t.completed).length;
  const totalTasks = baseTotalTasks + Math.max(0, tasks.length - 3);
  const completedTasks = baseCompletedTasks + completedInSession;
  const progressPct = Math.min(100, Math.round((completedTasks / totalTasks) * 100));

  const pendingTasks = tasks.filter((t) => !t.completed);
  const previewTasks = pendingTasks.slice(0, 2);

  const handleCompleteTask = (id: string, title: string) => {
    toggleTaskComplete(id);
    showToast(`Completada: ${title}`, "Deshacer", "task");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="Inicio" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-4 pb-6 pt-5 md:px-8 md:py-6">
        <div className="flex flex-col gap-1.5">
          <p className="text-caption-micro text-[var(--color-text-secondary)]">
            INICIO · ¡HOLA, {firstName.toUpperCase()}!
          </p>
          <h1 className="text-h1-pantalla">Un hogar en equilibrio</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Un vistazo a lo que comparten hoy.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
          {/* Índice semanal */}
          <div className="flex flex-col items-center gap-3 rounded-[var(--radius-card)] bg-[var(--color-brand-soft)] px-5 py-4 lg:col-span-5">
            <div className="flex w-full items-center justify-between gap-2">
              <p className="text-h2-seccion text-[var(--color-text-primary)]">Índice de Armonía</p>
              <Link
                href="/inicio/armonia"
                className="inline-flex h-[36px] items-center justify-center rounded-[var(--radius-button)] px-3 text-label-chip text-[var(--color-text-primary)] transition-colors hover:bg-white/60"
              >
                Cómo se calcula
              </Link>
            </div>

            <HarmonyIndex progress={progressPct} size="regular" />

            <p className="text-center text-item-subtexto text-[var(--color-text-primary)]">
              {completedTasks} de {totalTasks} tareas realizadas a tiempo
            </p>
          </div>

          {/* Próximos turnos */}
          <div className="flex flex-col gap-3.5 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-h2-seccion text-[var(--color-text-primary)]">
                Tus próximos turnos
              </h2>
              <span className="text-caption-micro text-[var(--color-text-secondary)]">
                {pendingTasks.length} pendientes
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {previewTasks.length > 0 ? (
                previewTasks.map((task) => (
                  <TaskRow
                    key={task.id}
                    title={task.title}
                    subtitle={`${task.assignee} · ${task.dueLabel} · ${task.tag}`}
                    completed={task.completed}
                    onClick={() => handleCompleteTask(task.id, task.title)}
                  />
                ))
              ) : (
                <TaskRow
                  title="Todas las tareas de hoy están listas"
                  subtitle="¡Excelente trabajo en equipo!"
                  completed
                />
              )}
            </div>

            <p className="text-caption-micro text-[var(--color-text-secondary)]">
              Toca una tarea para marcarla como cumplida al instante · Rotación automática el domingo
            </p>

            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <Button href="/inicio/turnos" variant="primary">
                Ver todos los turnos
              </Button>
              <Button href="/inicio/nueva-tarea" variant="secondary">
                Agregar tarea
              </Button>
            </div>
          </div>
        </div>
      </div>

      <BottomBar active="inicio" />
    </div>
  );
}
