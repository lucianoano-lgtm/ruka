"use client";

import { useRouter } from "next/navigation";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { useRukaStore } from "@/store/useRukaStore";

export default function PrivacidadSeguridadPage() {
  const router = useRouter();
  const { householdName, biometricEnabled, setBiometricEnabled, members } = useRukaStore();
  const others = members.filter((m) => !m.isCurrentUser).map((m) => m.name.split(" ")[0]);
  const othersText =
    others.length === 0
      ? "Solo tú"
      : others.length === 1
      ? others[0]
      : `${others.slice(0, -1).join(", ")} y ${others[others.length - 1]}`;

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Ajustes" leftHref="/ajustes" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-3.5 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Privacidad y seguridad</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Protege el acceso y revisa lo que compartes.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setBiometricEnabled(!biometricEnabled)}
          className={`flex cursor-pointer flex-col gap-1.5 rounded-[var(--radius-card)] p-4 text-left ${
            biometricEnabled
              ? "bg-[var(--color-brand-soft)]"
              : "border border-[var(--color-border-subtle)] bg-white"
          }`}
        >
          <p className="text-item-titulo">
            {biometricEnabled ? "✓ " : "○ "}Acceso biométrico {biometricEnabled ? "activo" : "inactivo"}
          </p>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Solicita huella o Face ID al abrir Ruka.
          </p>
        </button>

        <InfoCard
          tone="neutro"
          title="Cambiar contraseña  ›"
          message="Actualiza tu clave de acceso cuando lo necesites."
          href="/acceso/nueva-contrasena"
        />

        <InfoCard
          tone="neutro"
          title="Visible para integrantes del hogar"
          message={`${othersText} ${others.length > 1 ? "ven" : "ve"} los gastos, las tareas y los datos bancarios que cargues.`}
        />

        <InfoCard
          tone="neutro"
          title="Nunca compartimos tu contraseña"
          message="Tus credenciales son privadas y nunca visibles para otros miembros."
        />

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button variant="primary" onClick={() => router.push("/ajustes/perfil-guardado")}>
            Guardar preferencias
          </Button>
          <Button href="/ajustes/terminos" variant="secondary">
            Leer términos y privacidad
          </Button>
        </div>
      </div>

    </div>
  );
}
