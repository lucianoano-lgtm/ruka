"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { RukaLogo } from "@/components/brand/RukaLogo";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { StepProgress } from "@/components/onboarding/StepProgress";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { useRukaStore } from "@/store/useRukaStore";

export default function RegistroPage() {
  const router = useRouter();
  const createUserProfile = useRukaStore((s) => s.createUserProfile);
  const setRoomiesJoined = useRukaStore((s) => s.setRoomiesJoined);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [household, setHousehold] = useState("Depto 402");
  const [password, setPassword] = useState("");
  const [accepted, setAccepted] = useState(true);

  const canSubmit = accepted && name.trim().length > 0 && email.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    createUserProfile(name, email, household);
    // Recién creado, en el hogar solo estás tú: los roomies se suman al invitarlos.
    setRoomiesJoined(false);
    router.push("/acceso/plan");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Volver" leftHref="/acceso/bienvenida" rightLabel="Crear cuenta" />
      <StepProgress step={1} label="Tu perfil" />

      <form onSubmit={handleSubmit} className="flex flex-1 flex-col justify-between overflow-y-auto">
        <div className="flex flex-col gap-4 px-5 pt-4">
          <div className="flex items-start gap-3">
            <RukaLogo size={40} title="" className="shrink-0" />
            <div className="flex flex-col gap-1">
              <h1 className="text-h1-pantalla">Crea tu cuenta</h1>
              <p className="text-item-subtexto text-[var(--color-text-secondary)]">
                Cuéntanos quién eres y cómo se llama tu hogar. En esta demo, Sofía y Carlos se
                sumarán como tus roomies de prueba.
              </p>
            </div>
          </div>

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

          <FormField
            label="Nombre de tu hogar"
            placeholder="Ej. Depto 402"
            value={household}
            onChange={(e) => setHousehold(e.target.value)}
          />

          <FormField
            label="Contraseña"
            type="password"
            placeholder="Mínimo 8 caracteres"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            helperText="Para este prototipo puedes ingresar cualquier clave."
            required
          />

          <button
            type="button"
            role="checkbox"
            aria-checked={accepted}
            onClick={() => setAccepted((a) => !a)}
            className={`flex min-h-[44px] cursor-pointer items-start gap-3 rounded-[var(--radius-card)] p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)] ${
              accepted
                ? "bg-[var(--color-brand-soft)]"
                : "border border-[var(--color-border-subtle)] bg-white"
            }`}
          >
            <span
              aria-hidden="true"
              className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-[6px] border-2 ${
                accepted
                  ? "border-[var(--color-brand-primary)] bg-[var(--color-brand-primary)]"
                  : "border-[var(--color-border-subtle)] bg-white"
              }`}
            >
              {accepted && <Check className="size-3.5 text-[var(--color-text-primary)]" strokeWidth={3} />}
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-item-titulo text-[var(--color-text-primary)]">
                Acepto los términos y la privacidad
              </span>
              <span className="text-item-subtexto text-[var(--color-text-secondary)]">
                Solo compartiremos tu nombre e información de hogar con quienes invites.
              </span>
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-2 px-5 pb-6 pt-4">
          <Button type="submit" variant="primary" disabled={!canSubmit}>
            Crear cuenta y seguir
          </Button>
          <Button href="/acceso/login" variant="ghost">
            Ya tengo cuenta · Iniciar sesión
          </Button>
        </div>
      </form>
    </div>
  );
}
