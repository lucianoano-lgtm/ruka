"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { InfoCard } from "@/components/ui/InfoCard";
import { useRukaStore } from "@/store/useRukaStore";

export default function SoportePage() {
  const router = useRouter();
  const { householdName, profile } = useRukaStore();

  const [topic, setTopic] = useState("Problema con un gasto");
  const [email, setEmail] = useState(profile.email);
  const [message, setMessage] = useState("Necesito ayuda para revisar un comprobante.");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/ajustes/consulta-enviada");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Ajustes" leftHref="/ajustes" rightLabel={householdName} />

      <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-3.5 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1">
          <h1 className="text-h1-pantalla">¿En qué te ayudamos?</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Cuéntanos qué ocurrió sin incluir contraseñas ni datos bancarios.
          </p>
        </div>

        <FormField
          label="Tema"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          required
        />

        <FormField
          label="Tu correo"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <FormField
          label="Mensaje"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <InfoCard
          tone="neutro"
          title="Antes de enviar"
          message="La consulta incluirá el nombre del hogar para dar contexto más rápido."
        />

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button type="submit" variant="primary">
            Enviar consulta
          </Button>
          <Button href="/ajustes" variant="secondary">
            Volver a ajustes
          </Button>
        </div>
      </form>

      <BottomBar active="ajustes" />
    </div>
  );
}
