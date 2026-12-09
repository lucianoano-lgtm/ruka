"use client";

import { useState } from "react";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";

export default function CorreoEnviadoPage() {
  const [resent, setResent] = useState(false);

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Recuperar" leftHref="/acceso/recuperar" rightLabel="Correo" />

      <div className="flex flex-1 flex-col justify-between overflow-y-auto">
        <div className="flex flex-col gap-4 px-4 pt-5">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-h1-pantalla">Revisa tu correo</h1>
            <p className="text-item-subtexto text-[var(--color-text-secondary)]">
              Si existe una cuenta con sofia@ruka.cl, recibirás el enlace en unos segundos.
            </p>
          </div>

          <InfoCard
            tone="destacado"
            title={resent ? "✓ Enlace reenviado" : "✓ Solicitud recibida"}
            message="Revisa tu bandeja principal y la carpeta de correo no deseado."
          />

          <InfoCard
            tone="neutro"
            title="¿No lo encuentras?"
            message="Puedes reenviar el enlace o probar el flujo directamente desde el botón de demostración."
          />
        </div>

        <div className="flex flex-col gap-2 px-4 pb-6 pt-4">
          <Button href="/acceso/nueva-contrasena" variant="primary">
            Abrir enlace de recuperación · Demostración
          </Button>
          <Button
            variant="secondary"
            onClick={() => setResent(true)}
          >
            Reenviar enlace
          </Button>
          <Button href="/acceso/login" variant="ghost">
            Volver a iniciar sesión
          </Button>
        </div>
      </div>
    </div>
  );
}
