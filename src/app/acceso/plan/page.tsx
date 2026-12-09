"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Check, User } from "lucide-react";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { StepProgress } from "@/components/onboarding/StepProgress";
import { useSnapCarousel } from "@/components/onboarding/useSnapCarousel";
import { PLANS, formatPlanPrice, getPlan } from "@/lib/plans";
import { useRukaStore } from "@/store/useRukaStore";

export default function SeleccionPlanPage() {
  const router = useRouter();
  const { selectedPlan, setPlan, householdName } = useRukaStore();

  const initialIndex = Math.max(
    0,
    PLANS.findIndex((p) => p.id === selectedPlan)
  );
  const { ref, index, goTo, onScroll } = useSnapCarousel(PLANS.length, initialIndex);

  // La tarjeta centrada es el plan elegido (como los selectores de planes de apps de IA).
  useEffect(() => {
    const id = PLANS[index]?.id;
    if (id && id !== useRukaStore.getState().selectedPlan) setPlan(id);
  }, [index, setPlan]);

  const currentPlan = getPlan(selectedPlan);

  const select = (i: number, focus = false) => {
    const target = Math.max(0, Math.min(PLANS.length - 1, i));
    setPlan(PLANS[target].id);
    goTo(target);
    if (focus) {
      (ref.current?.children[target] as HTMLElement | undefined)?.focus({ preventScroll: true });
    }
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Tu perfil" leftHref="/acceso/registro" rightLabel={householdName} />
      <StepProgress step={2} label="Plan del hogar" />

      <div className="flex flex-1 flex-col justify-between overflow-y-auto">
        <div className="flex flex-col gap-4 pt-4">
          <div className="flex flex-col gap-1.5 px-5">
            <h1 className="text-h1-pantalla">Elige el plan de tu hogar</h1>
            <p className="text-item-subtexto text-[var(--color-text-secondary)]">
              Desliza para comparar. Puedes cambiarlo después si se suma alguien más a{" "}
              {householdName}.
            </p>
          </div>

          <div
            ref={ref}
            onScroll={onScroll}
            role="radiogroup"
            aria-label="Planes disponibles"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                e.preventDefault();
                select(index + 1, true);
              } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                e.preventDefault();
                select(index - 1, true);
              }
            }}
            className="ruka-no-scrollbar relative flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-[10%] py-2"
          >
            {PLANS.map((plan, i) => {
              const active = plan.id === selectedPlan;
              return (
                <button
                  key={plan.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  tabIndex={active ? 0 : -1}
                  aria-label={`${plan.name}: hasta ${plan.capacity} integrantes, ${formatPlanPrice(plan)}`}
                  onClick={() => select(i)}
                  className={`flex w-full shrink-0 snap-center snap-always cursor-pointer flex-col gap-4 rounded-[20px] p-5 text-left transition-[transform,background-color,border-color] duration-300 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)] ${
                    active
                      ? "border-2 border-[var(--color-brand-primary)] bg-[var(--color-brand-soft)] shadow-[0_8px_24px_rgba(244,122,56,0.18)]"
                      : "scale-[0.96] border-2 border-[var(--color-border-subtle)] bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-h2-seccion">{plan.name}</span>
                    {plan.recommended && (
                      <span className="rounded-full bg-[var(--color-brand-primary)] px-2.5 py-1 text-caption-micro font-semibold text-[var(--color-text-primary)]">
                        Recomendado
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-end gap-2">
                      <span className="text-[64px] font-bold leading-[0.9] tracking-tight text-[var(--color-text-primary)]">
                        {plan.capacity}
                      </span>
                      <span className="pb-1 text-item-titulo leading-tight text-[var(--color-text-secondary)]">
                        integrantes
                        <br />
                        como máximo
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-0.5" aria-hidden="true">
                      {Array.from({ length: plan.capacity }, (_, k) => (
                        <User
                          key={k}
                          className="size-[18px] fill-[var(--color-brand-primary)]/25 text-[var(--color-brand-primary)]"
                          strokeWidth={1.75}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <span className="text-[22px] font-bold leading-[28px]">{formatPlanPrice(plan)}</span>
                    <span className="text-item-subtexto text-[var(--color-text-secondary)]">{plan.idealFor}</span>
                  </div>

                  <ul className="flex flex-col gap-1.5">
                    {plan.benefits.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-item-subtexto text-[var(--color-text-primary)]">
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-status-lleno)]">
                          <Check className="size-3 text-white" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>

          <div className="flex justify-center gap-1.5 px-5" aria-label="Ir a un plan" role="group">
            {PLANS.map((plan, i) => {
              const active = plan.id === selectedPlan;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => select(i)}
                  aria-label={`Ver ${plan.name}`}
                  aria-current={active ? "true" : undefined}
                  className={`min-h-[44px] cursor-pointer rounded-full px-4 text-label-chip transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)] ${
                    active
                      ? "bg-[var(--color-text-primary)] text-white"
                      : "text-[var(--color-text-secondary)] hover:bg-[var(--color-brand-soft)]"
                  }`}
                >
                  {plan.shortName}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2 px-5 pb-6 pt-4">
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
