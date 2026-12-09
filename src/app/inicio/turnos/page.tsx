"use client";

import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { TaskRow } from "@/components/ui/TaskRow";
import { useRukaStore } from "@/store/useRukaStore";

export default function TurnosSemanalesPage() {
  const { householdName, tasks, toggleTaskComplete, showToast } = useRukaStore();

  const handleTaskClick = (id: string, title: string, currentlyCompleted: boolean) => {
    toggleTaskComplete(id);
    if (!currentlyCompleted) {
      showToast(`Completada: ${title}`, "Deshacer", "task");
    } else {
      showToast(`Pendiente nuevamente: ${title}`);
    }
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Inicio" leftHref="/inicio" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-6 pt-5 md:px-8 md:py-6">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Turnos de esta semana</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Revisa responsables y marca lo que ya está listo.
          </p>
        </div>

        <InfoCard
          tone="destacado"
          title="Semana actual · Rotación semanal"
          message="Toca una tarea para marcarla o desmarcarla al instante."
        />

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {tasks.map((task) => (
            <TaskRow
              key={task.id}
              title={task.title}
              subtitle={
                task.completed
                  ? `Completada hoy · ${task.assignee}`
                  : `${task.assignee} · ${task.dueLabel} · ${task.tag}`
              }
              completed={task.completed}
              onClick={() => handleTaskClick(task.id, task.title, task.completed)}
            />
          ))}
        </div>

        <p className="text-caption-micro text-[var(--color-text-secondary)]">
          Si marcas una tarea por error, toca "Deshacer" en la notificación o vuelve a tocarla.
        </p>

        <div className="mt-auto pt-2 sm:max-w-[280px]">
          <Button href="/inicio/nueva-tarea" variant="primary">
            Agregar tarea
          </Button>
        </div>
      </div>

      <BottomBar active="inicio" />
    </div>
  );
}
