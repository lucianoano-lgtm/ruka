"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { useRukaStore } from "@/store/useRukaStore";

export default function RegistroPage() {
  const router = useRouter();
  const createUserProfile = useRukaStore((s) => s.createUserProfile);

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
    router.push("/acceso/plan");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="Ruka" rightLabel="Paso 1 de 3" />

      <form onSubmit={handleSubmit} className="flex flex-1 flex-col justify-between overflow-y-auto">
        <div className="flex flex-col gap-4 px-5 pt-5">
          <div className="flex flex-col gap-1.5">
            <p className="text-caption-micro text-[var(--color-text-secondary)]">
              BIENVENIDA A RUKA
            </p>
            <h1 className="text-h1-pantalla">Crea tu propio perfil</h1>
            <p className="text-item-subtexto text-[var(--color-text-secondary)]">
              Ingresa tu nombre para personalizar tu hogar. Sofía y Carlos ya están listos como tus roomies de prueba.
            </p>
          </div>

          <FormField
            label="Tu nombre"
            placeholder="Ej. Lucía Pérez"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <FormField
            label="Correo electrónico"
            type="email"
            placeholder="tu@correo.cl"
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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            helperText="Para este prototipo puedes ingresar cualquier clave."
            required
          />

          <button
            type="button"
            onClick={() => setAccepted((a) => !a)}
            className={`flex cursor-pointer flex-col gap-2 rounded-[var(--radius-card)] p-4 text-left transition-colors ${
              accepted
                ? "bg-[var(--color-brand-soft)]"
                : "border border-[var(--color-border-subtle)] bg-white"
            }`}
          >
            <p className="text-item-titulo text-[var(--color-text-primary)]">
              {accepted ? "✓ " : "○ "}Acepto los términos y la privacidad
            </p>
            <p className="text-item-subtexto text-[var(--color-text-secondary)]">
              Solo compartiremos tu nombre e información de hogar con quienes invites.
            </p>
          </button>
        </div>

        <div className="flex flex-col gap-2 px-5 pb-6 pt-4">
          <Button type="submit" variant="primary" disabled={!canSubmit}>
            Crear mi perfil
          </Button>
          <Button href="/acceso/login" variant="secondary">
            Ya tengo cuenta
          </Button>
        </div>
      </form>
    </div>
  );
}
