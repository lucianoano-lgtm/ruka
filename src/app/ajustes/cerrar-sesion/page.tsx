"use client";

import { useRouter } from "next/navigation";
import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { useRukaStore } from "@/store/useRukaStore";

export default function CerrarSesionPage() {
  const router = useRouter();
  const { householdName, profile, setLoggedIn } = useRukaStore();

  const handleLogout = () => {
    setLoggedIn(false);
    router.push("/acceso/login");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Ajustes" leftHref="/ajustes" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">¿Cerrar sesión?</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Saldrás de Ruka en este dispositivo.
          </p>
        </div>

        <InfoCard
          tone="destacado"
          title="Tu hogar no se elimina"
          message={`${householdName} seguirá activo para el resto de los integrantes.`}
        />

        <InfoCard
          tone="neutro"
          title={profile.name}
          message={profile.email}
        />

        <p className="text-caption-micro text-[var(--color-text-secondary)]">
          Podrás volver a entrar con tu correo y contraseña cuando quieras.
        </p>

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button href="/ajustes" variant="primary">
            Seguir en Ruka
          </Button>
          <Button variant="secondary" onClick={handleLogout}>
            Sí, cerrar sesión
          </Button>
        </div>
      </div>

      <BottomBar active="ajustes" />
    </div>
  );
}
