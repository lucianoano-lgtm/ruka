"use client";

import { useEffect } from "react";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { formatFreeSlots, freeSlots, getPlan, splitMembersByPlan } from "@/lib/plans";
import { useRukaStore } from "@/store/useRukaStore";

export default function MiembrosConfirmadosPage() {
  const { householdName, members, selectedPlan, hasSeenOnboarding, setRoomiesJoined } =
    useRukaStore();

  // En la demo, llegar aquí simula que los roomies aceptaron la invitación.
  useEffect(() => {
    setRoomiesJoined(true);
  }, [setRoomiesJoined]);

  const plan = getPlan(selectedPlan);
  const { inside, waiting } = splitMembersByPlan(plan, members, true);
  const free = freeSlots(plan, inside.length);
  const me = members.find((m) => m.isCurrentUser);
  const joinedSomeoneElse = me?.role === "Miembro";

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Invitación" leftHref="/acceso/generar-qr" rightLabel={householdName} />

      <div className="flex flex-1 flex-col justify-between overflow-y-auto">
        <div className="flex flex-col gap-4 px-5 pt-5">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-h1-pantalla">
              {joinedSomeoneElse ? `¡Ya eres parte de ${householdName}!` : "Tu hogar está listo"}
            </h1>
            <p className="text-item-subtexto text-[var(--color-text-secondary)]">
              Ya pueden empezar a organizar la convivencia en {householdName}.
            </p>
          </div>

          <InfoCard
            tone="destacado"
            title={`✓ ${plan.name} activo`}
            message={`${inside.length} de ${plan.capacity} cupos ocupados · ${
              free > 0 ? formatFreeSlots(free) : "hogar completo"
            }.`}
          />

          {inside.map((m) => (
            <InfoCard
              key={m.id}
              tone="neutro"
              title={m.isCurrentUser ? `${m.name} (tú)` : m.name}
              message={`${m.role} · ${m.email}`}
            />
          ))}

          {waiting.length > 0 && (
            <InfoCard
              tone="neutro"
              href="/acceso/plan"
              title={`${waiting.map((m) => m.name.split(" ")[0]).join(" y ")} quedó esperando cupo`}
              message={`Tu ${plan.name} es para ${plan.capacity} personas. Toca aquí para cambiar de plan y sumar a ${
                waiting.length === 1 ? "esa persona" : "esas personas"
              }.`}
            />
          )}
        </div>

        <div className="flex flex-col gap-2 px-5 pb-6 pt-4">
          {hasSeenOnboarding ? (
            <Button href="/inicio" variant="primary">
              Ir al inicio
            </Button>
          ) : (
            <Button href="/acceso/onboarding" variant="primary">
              Ver cómo funciona Ruka
            </Button>
          )}
          {free > 0 ? (
            <Button href="/acceso/generar-qr" variant="secondary">
              Invitar a otra persona
            </Button>
          ) : (
            <Button href="/acceso/plan" variant="secondary">
              Cambiar de plan
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
