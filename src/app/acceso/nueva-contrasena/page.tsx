"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { InfoCard } from "@/components/ui/InfoCard";

export default function NuevaContrasenaPage() {
  const router = useRouter();
  const [pass1, setPass1] = useState("Ruka2026!");
  const [pass2, setPass2] = useState("Ruka2026!");
  const mismatch = pass1 !== pass2 || pass1.length < 8;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mismatch) return;
    router.push("/acceso/contrasena-actualizada");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Correo" leftHref="/acceso/correo-enviado" rightLabel="Seguridad" />

      <form onSubmit={handleSubmit} className="flex flex-1 flex-col justify-between overflow-y-auto">
        <div className="flex flex-col gap-4 px-4 pt-5">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-h1-pantalla">Elige una nueva contraseña</h1>
            <p className="text-item-subtexto text-[var(--color-text-secondary)]">
              Este paso se abre desde el enlace de recuperación.
            </p>
          </div>

          <FormField
            label="Nueva contraseña"
            type="password"
            value={pass1}
            onChange={(e) => setPass1(e.target.value)}
            required
          />

          <FormField
            label="Repite la contraseña"
            type="password"
            value={pass2}
            onChange={(e) => setPass2(e.target.value)}
            helperText={
              mismatch
                ? "Asegúrate de que ambas contraseñas coincidan y tengan al menos 8 caracteres."
                : undefined
            }
            required
          />

          <InfoCard
            tone="neutro"
            title="Una contraseña segura"
            message="Combina al menos 8 caracteres con letras y números."
          />
        </div>

        <div className="flex flex-col gap-2 px-4 pb-6 pt-4">
          <Button type="submit" variant="primary" disabled={mismatch}>
            Guardar nueva contraseña
          </Button>
          <Button href="/acceso/login" variant="secondary">
            Volver al acceso
          </Button>
        </div>
      </form>
    </div>
  );
}
