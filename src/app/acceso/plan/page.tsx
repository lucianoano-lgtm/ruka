"use client";

import { useRouter } from "next/navigation";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { useRukaStore } from "@/store/useRukaStore";

const plans = [
  {
    id: "duo" as const,
    name: "Plan Dúo",
    subtitle: "Hasta 2 integrantes · Gratis",
    detail: "Ideal para parejas o dos roomies organizando gastos y turnos.",
  },
  {
    id: "hogar" as const,
    name: "Plan Hogar",
    subtitle: "Hasta 5 integrantes · Recomendado",
    detail: "Incluye historial ilimitado, prorrateo flexible y despensa sincronizada.",
  },
  {
    id: "residencia" as const,
    name: "Plan Residencia",
    subtitle: "Hasta 12 integrantes",
    detail: "Pensado para casas compartidas grandes o residencias estudiantiles.",
  },
];

export default function SeleccionPlanPage() {
  const router = useRouter();
  const { selectedPlan, setPlan } = useRukaStore();

  const currentPlan = plans.find((p) => p.id === selectedPlan) ?? plans[1];

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Registro" leftHref="/acceso/registro" rightLabel="Paso 2 de 3" />

      <div className="flex flex-1 flex-col justify-between overflow-y-auto">
        <div className="flex flex-col gap-4 px-4 pt-5">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-h1-pantalla">Elige el plan de tu hogar</h1>
            <p className="text-item-subtexto text-[var(--color-text-secondary)]">
              Puedes ajustarlo después si se suma alguien más a Depto 402.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {plans.map((plan) => {
              const active = selectedPlan === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setPlan(plan.id)}
                  className={`flex cursor-pointer flex-col gap-1.5 rounded-[var(--radius-card)] p-4 text-left transition-colors ${
                    active
                      ? "border-2 border-[var(--color-brand-primary)] bg-[var(--color-brand-soft)]"
                      : "border border-[var(--color-border-subtle)] bg-white hover:border-[var(--color-brand-primary)]/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-item-titulo text-[var(--color-text-primary)]">
                      {active ? "● " : "○ "}
                      {plan.name}
                    </p>
                    <span className="text-caption-micro text-[var(--color-brand-primary)]">
                      {plan.subtitle}
                    </span>
                  </div>
                  <p className="text-item-subtexto text-[var(--color-text-secondary)]">
                    {plan.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2 px-4 pb-6 pt-4">
          <Button variant="primary" onClick={() => router.push("/acceso/generar-qr")}>
            Continuar con {currentPlan.name}
          </Button>
          <Button href="/acceso/unirse-hogar" variant="ghost">
            Ya tengo un código de invitación
          </Button>
        </div>
      </div>
    </div>
  );
}
