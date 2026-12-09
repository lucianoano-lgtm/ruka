"use client";

import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";

export default function ContrasenaActualizadaPage() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="Acceso" rightLabel="Listo" />

      <div className="flex flex-1 flex-col justify-between overflow-y-auto">
        <div className="flex flex-col gap-4 px-4 pt-5">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-h1-pantalla">Acceso recuperado</h1>
            <p className="text-item-subtexto text-[var(--color-text-secondary)]">
              Ya puedes entrar a tu hogar con la nueva contraseña.
            </p>
          </div>

          <InfoCard
            tone="destacado"
            title="✓ Contraseña actualizada"
            message="Tu nueva clave quedó guardada de forma segura."
          />

          <InfoCard
            tone="neutro"
            title="Tu hogar sigue intacto"
            message="Tus gastos, turnos y productos de despensa siguen tal como los dejaste."
          />
        </div>

        <div className="px-4 pb-6 pt-4">
          <Button href="/acceso/login" variant="primary">
            Iniciar sesión
          </Button>
        </div>
      </div>
    </div>
  );
}
