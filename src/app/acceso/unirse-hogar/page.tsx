"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { InfoCard } from "@/components/ui/InfoCard";
import { StepProgress } from "@/components/onboarding/StepProgress";
import { formatFreeSlots, freeSlots, getPlan } from "@/lib/plans";
import { useRukaStore } from "@/store/useRukaStore";

export default function UnirseHogarPage() {
  const router = useRouter();
  const {
    householdName,
    inviteCode,
    selectedPlan,
    members,
    hasCreatedProfile,
    createUserProfile,
    updateMemberRole,
    setRoomiesJoined,
  } = useRukaStore();
  const [code, setCode] = useState(inviteCode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const plan = getPlan(selectedPlan);
  // El hogar al que te unes: sus integrantes actuales, sin contarte a ti. Sin perfil
  // propio, la demo trae a Sofía como «usuaria actual» del hogar: ella cuenta.
  const householdMembers = hasCreatedProfile ? members.filter((m) => !m.isCurrentUser) : members;
  const admin =
    householdMembers.find((m) => m.role === "Administrador") ?? householdMembers[0];
  const free = freeSlots(plan, householdMembers.length);
  const isFull = free === 0;

  const needsProfile = !hasCreatedProfile;
  const canJoin =
    !isFull && code.trim().length > 0 && (!needsProfile || (name.trim() && email.trim()));

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canJoin) return;
    if (needsProfile) {
      createUserProfile(name, email);
      // Te unes como integrante; quien te invitó sigue administrando.
      updateMemberRole("m-user", "Miembro");
      if (admin) updateMemberRole(admin.id, "Administrador");
    }
    setRoomiesJoined(true);
    router.push("/acceso/miembros-confirmados");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Escanear" leftHref="/acceso/escanear-qr" rightLabel="Invitación" />
      <StepProgress step={2} total={2} label="Confirma y únete" />

      <form onSubmit={handleJoin} className="flex flex-1 flex-col justify-between overflow-y-auto">
        <div className="flex flex-col gap-4 px-5 pt-4">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-h1-pantalla">Únete a {householdName}</h1>
            <p className="text-item-subtexto text-[var(--color-text-secondary)]">
              Revisa el hogar antes de confirmar tu incorporación.
            </p>
          </div>

          <FormField
            label="Código de invitación"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />

          <InfoCard
            tone="destacado"
            title={`${householdName} · ${plan.name}`}
            message={`${admin ? `Administrado por ${admin.name} · ` : ""}${householdMembers.length} de ${
              plan.capacity
            } cupos ocupados · ${isFull ? "sin cupos libres" : formatFreeSlots(free)}.`}
          />

          {needsProfile && (
            <>
              <FormField
                label="Tu nombre"
                placeholder="Ej. Lucía Pérez"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <FormField
                label="Correo electrónico"
                type="email"
                placeholder="tu@correo.cl"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </>
          )}

          <InfoCard
            tone="neutro"
            title="Compartirás con tu hogar"
            message="Turnos semanales, resumen de gastos compartidos y lista de despensa."
          />

          <p className="text-caption-micro text-[var(--color-text-secondary)]">
            {isFull
              ? "Este hogar no tiene cupos libres. Pídele a quien administra que cambie de plan."
              : "Si el código vence o el hogar no tiene cupos, podrás solicitar uno nuevo a quien administra."}
          </p>
        </div>

        <div className="flex flex-col gap-2 px-5 pb-6 pt-4">
          <Button type="submit" variant="primary" disabled={!canJoin}>
            Confirmar incorporación
          </Button>
          <Button href="/acceso/escanear-qr" variant="secondary">
            Usar otro código
          </Button>
        </div>
      </form>
    </div>
  );
}
