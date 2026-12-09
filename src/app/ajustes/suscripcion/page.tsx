"use client";

import { useRouter } from "next/navigation";
import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { useRukaStore } from "@/store/useRukaStore";

const planOptions = [
  { id: "hogar" as const, title: "Plan Hogar · Actual", desc: "Hasta 5 integrantes · Todo incluido" },
  { id: "duo" as const, title: "Plan Dúo", desc: "Hasta 2 integrantes · Gratis" },
  { id: "residencia" as const, title: "Plan Residencia", desc: "Hasta 12 integrantes · Casas grandes" },
];

export default function SuscripcionPage() {
  const router = useRouter();
  const { householdName, selectedPlan, setPlan } = useRukaStore();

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

        {planOptions.map((opt) => {
          const active = selectedPlan === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setPlan(opt.id)}
              className={`flex cursor-pointer flex-col gap-1.5 rounded-[var(--radius-card)] p-4 text-left ${
                active
                  ? "border-2 border-[var(--color-brand-primary)] bg-[var(--color-brand-soft)]"
                  : "border border-[var(--color-border-subtle)] bg-white"
              }`}
            >
              <p className="text-item-titulo">
                {active ? "● " : "○ "}
                {opt.title}
              </p>
              <p className="text-item-subtexto text-[var(--color-text-secondary)]">{opt.desc}</p>
            </button>
          );
        })}

        <InfoCard
          tone="neutro"
          title="Sin cambios hasta confirmar"
          message="Este prototipo te permite probar la selección sin cobros reales."
        />

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button variant="primary" onClick={() => router.push("/ajustes/perfil-guardado")}>
            Mantener Plan seleccionado
          </Button>
          <Button href="/ajustes/integrantes" variant="secondary">
            Volver a integrantes
          </Button>
        </div>
      </div>

      <BottomBar active="ajustes" />
    </div>
  );
}
