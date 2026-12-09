"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { PLANS, formatPlanPrice, getPlan, type PlanId } from "@/lib/plans";
import { useRukaStore } from "@/store/useRukaStore";

export default function SuscripcionPage() {
  const router = useRouter();
  const { householdName, selectedPlan, setPlan, members, showToast } = useRukaStore();
  // La elección queda en borrador hasta confirmar.
  const [choice, setChoice] = useState<PlanId>(selectedPlan);
  const chosen = getPlan(choice);
  const tooSmall = members.length > chosen.capacity;

  const handleConfirm = () => {
    setPlan(choice);
    showToast(choice === selectedPlan ? `Sigues con ${chosen.name}` : `Listo, ahora tienen ${chosen.name}`);
    router.push("/ajustes/integrantes");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader
        leftLabel="‹ Integrantes"
        leftHref="/ajustes/integrantes"
        rightLabel={householdName}
      />

      <div className="flex flex-1 flex-col gap-3.5 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Tu plan actual</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Revisa el tamaño del hogar antes de elegir un plan.
          </p>
        </div>

        {PLANS.map((opt) => {
          const active = choice === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setChoice(opt.id)}
              aria-pressed={active}
              className={`flex cursor-pointer flex-col gap-1.5 rounded-[var(--radius-card)] p-4 text-left ${
                active
                  ? "border-2 border-[var(--color-brand-primary)] bg-[var(--color-brand-soft)]"
                  : "border border-[var(--color-border-subtle)] bg-white"
              }`}
            >
              <p className="text-item-titulo">
                {active ? "● " : "○ "}
                {opt.name}
                {opt.id === selectedPlan ? " · el actual" : ""}
              </p>
              <p className="text-item-subtexto text-[var(--color-text-secondary)]">
                Hasta {opt.capacity} integrantes · {formatPlanPrice(opt)}
              </p>
            </button>
          );
        })}

        <InfoCard
          tone={tooSmall ? "destacado" : "neutro"}
          title={tooSmall ? `En ${chosen.name} caben ${chosen.capacity}` : "Nada cambia hasta que confirmes"}
          message={
            tooSmall
              ? `Hoy son ${members.length} en ${householdName}: alguien quedaría esperando cupo.`
              : "Es un prototipo: no hay cobros reales."
          }
        />

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button variant="primary" onClick={handleConfirm}>
            {choice === selectedPlan ? `Seguir con ${chosen.name}` : `Cambiar a ${chosen.name}`}
          </Button>
          <Button href="/ajustes/integrantes" variant="secondary">
            Volver a integrantes
          </Button>
        </div>
      </div>

    </div>
  );
}
