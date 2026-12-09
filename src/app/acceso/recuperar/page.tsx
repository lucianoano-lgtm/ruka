"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { InfoCard } from "@/components/ui/InfoCard";

export default function RecuperarContrasenaPage() {
  const router = useRouter();
  const [email, setEmail] = useState("sofia@ruka.cl");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/acceso/correo-enviado");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Acceso" leftHref="/acceso/login" rightLabel="Recuperación" />

      <form onSubmit={handleSubmit} className="flex flex-1 flex-col justify-between overflow-y-auto">
        <div className="flex flex-col gap-4 px-4 pt-5">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-h1-pantalla">Recupera tu acceso</h1>
            <p className="text-item-subtexto text-[var(--color-text-secondary)]">
              Te enviaremos un enlace para crear una nueva contraseña.
            </p>
          </div>

          <FormField
            label="Correo electrónico"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <InfoCard
            tone="destacado"
            title="Un enlace, solo para ti"
            message="Por seguridad, el enlace caduca en 15 minutos y solo funciona una vez."
          />
        </div>

        <div className="flex flex-col gap-2 px-4 pb-6 pt-4">
          <Button type="submit" variant="primary">
            Enviar enlace
          </Button>
          <Button href="/acceso/login" variant="secondary">
            Volver a iniciar sesión
          </Button>
        </div>
      </form>
    </div>
  );
}
