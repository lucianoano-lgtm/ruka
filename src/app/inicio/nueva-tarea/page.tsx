"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { CategoryChip } from "@/components/ui/CategoryChip";
import { FormField } from "@/components/ui/FormField";
import { addDays, weekdayLong } from "@/lib/tareas";
import { useRukaStore } from "@/store/useRukaStore";

/** Opciones de plazo: hoy, mañana y los 5 días siguientes, para que la tarea aparezca en el calendario de Inicio. */
function dueOptions(today = new Date()) {
  return Array.from({ length: 7 }, (_, i) => {
    if (i === 0) return "Hoy";
    if (i === 1) return "Mañana";
    return `Este ${weekdayLong(addDays(today, i))}`;
  });
}

export default function NuevaTareaPage() {
  const router = useRouter();
  const { householdName, members, addTask } = useRukaStore();
  const [title, setTitle] = useState("Limpiar refrigerador");
  const [assignee, setAssignee] = useState((members.find((m) => m.isCurrentUser) ?? members[0])?.name.split(" ")[0] ?? "");
  const [options] = useState(() => dueOptions());
  const [dueLabel, setDueLabel] = useState(options[1]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(title.trim(), assignee, dueLabel);
    router.push("/inicio/tarea-guardada");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Turnos" leftHref="/inicio/turnos" rightLabel={householdName} />

      <form onSubmit={handleSubmit} className="flex flex-1 flex-col justify-between overflow-y-auto">
        <div className="flex flex-col gap-4 px-4 pt-5">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-h1-pantalla">Nueva tarea del hogar</h1>
            <p className="text-item-subtexto text-[var(--color-text-secondary)]">
              Elige quién la hace y para qué día. Aparecerá en el calendario de Inicio.
            </p>
          </div>

          <FormField
            label="Nombre de la tarea"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <div className="flex flex-col gap-2">
            <p className="text-label-chip text-[var(--color-text-primary)]">Responsable</p>
            <div className="flex gap-2">
              {members.map((m) => {
                const firstName = m.name.split(" ")[0];
                return (
                  <CategoryChip
                    key={m.id}
                    label={firstName}
                    active={assignee === firstName}
                    onClick={() => setAssignee(firstName)}
                  />
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-label-chip text-[var(--color-text-primary)]">¿Para cuándo?</p>
            <div className="flex flex-wrap gap-2">
              {options.map((opt) => (
                <CategoryChip
                  key={opt}
                  label={opt.replace(/^Este (.)/, (_m, c: string) => c.toUpperCase())}
                  active={dueLabel === opt}
                  onClick={() => setDueLabel(opt)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 px-4 pb-4 pt-4">
          <Button type="submit" variant="primary">
            Guardar tarea
          </Button>
          <Button href="/inicio/turnos" variant="secondary">
            Cancelar
          </Button>
        </div>
      </form>

    </div>
  );
}
