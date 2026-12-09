"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { useRukaStore } from "@/store/useRukaStore";

function GestionarMiembroContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id") ?? "m2";
  const { members, updateMemberRole } = useRukaStore();

  const member = members.find((m) => m.id === id) ?? members[1] ?? members[0];
  const [role, setRole] = useState<"Miembro" | "Administrador">(member?.role ?? "Miembro");

  const handleSave = () => {
    if (member) {
      updateMemberRole(member.id, role);
    }
    router.push("/ajustes/perfil-guardado");
  };

  return (
    <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-5">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-h1-pantalla">Rol de integrante</h1>
        <p className="text-item-subtexto text-[var(--color-text-secondary)]">
          {member?.name} · {member?.email}
        </p>
      </div>

      <button
        type="button"
        onClick={() => setRole("Miembro")}
        className={`flex cursor-pointer flex-col gap-1.5 rounded-[var(--radius-card)] p-4 text-left ${
          role === "Miembro"
            ? "border-2 border-[var(--color-brand-primary)] bg-[var(--color-brand-soft)]"
            : "border border-[var(--color-border-subtle)] bg-white"
        }`}
      >
        <p className="text-item-titulo">
          {role === "Miembro" ? "● " : "○ "}Miembro
        </p>
        <p className="text-item-subtexto text-[var(--color-text-secondary)]">
          Registra gastos, marca tareas y actualiza despensa.
        </p>
      </button>

      <button
        type="button"
        onClick={() => setRole("Administrador")}
        className={`flex cursor-pointer flex-col gap-1.5 rounded-[var(--radius-card)] p-4 text-left ${
          role === "Administrador"
            ? "border-2 border-[var(--color-brand-primary)] bg-[var(--color-brand-soft)]"
            : "border border-[var(--color-border-subtle)] bg-white"
        }`}
      >
        <p className="text-item-titulo">
          {role === "Administrador" ? "● " : "○ "}Administrador
        </p>
        <p className="text-item-subtexto text-[var(--color-text-secondary)]">
          También puede invitar personas, cambiar roles y gestionar el plan.
        </p>
      </button>

      <InfoCard
        tone="neutro"
        title="Conserva al menos un administrador"
        message="Así el hogar siempre tendrá quien gestione invitaciones y cupos."
      />

      <div className="mt-auto flex flex-col gap-2 pt-2">
        <Button variant="primary" onClick={handleSave}>
          Guardar rol
        </Button>
        <Button href="/ajustes/integrantes" variant="secondary">
          Cancelar
        </Button>
      </div>
    </div>
  );
}

export default function GestionarMiembroPage() {
  const householdName = useRukaStore((s) => s.householdName);

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader
        leftLabel="‹ Integrantes"
        leftHref="/ajustes/integrantes"
        rightLabel={householdName}
      />
      <Suspense fallback={<div className="p-4 text-item-subtexto">Cargando...</div>}>
        <GestionarMiembroContent />
      </Suspense>
      <BottomBar active="ajustes" />
    </div>
  );
}
