"use client";

import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { formatFreeSlots, freeSlots, getPlan } from "@/lib/plans";
import { useRukaStore } from "@/store/useRukaStore";

export default function IntegrantesCuposPage() {
  const { householdName, members, selectedPlan } = useRukaStore();
  const plan = getPlan(selectedPlan);
  const free = freeSlots(plan, members.length);

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Ajustes" leftHref="/ajustes" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Personas de tu hogar</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Administra integrantes y revisa los cupos de {householdName}.
          </p>
        </div>

        <InfoCard
          tone="destacado"
          title={`${Math.min(members.length, plan.capacity)} de ${plan.capacity} cupos ocupados`}
          message={`${plan.name} activo · ${free === 0 ? "sin cupos libres" : `te queda${free === 1 ? "" : "n"} ${formatFreeSlots(free)}`}.`}
        />

        {members.map((m) => (
          <InfoCard
            key={m.id}
            tone="neutro"
            title={`${m.name}${m.isCurrentUser ? " · Tú" : "  ›"}`}
            message={`${m.role} · ${m.email}`}
            href={m.isCurrentUser ? undefined : `/ajustes/gestionar-miembro?id=${m.id}`}
          />
        ))}

        <InfoCard
          tone="neutro"
          title="Solo administración cambia roles"
          message="Puedes asignar a otro integrante como administrador antes de salir del hogar."
        />

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button href="/acceso/generar-qr" variant="primary">
            Invitar con QR o código
          </Button>
          <Button href="/ajustes/suscripcion" variant="secondary">
            Gestionar plan
          </Button>
        </div>
      </div>

    </div>
  );
}
