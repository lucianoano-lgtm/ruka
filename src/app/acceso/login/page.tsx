"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { InfoCard } from "@/components/ui/InfoCard";
import { useRukaStore } from "@/store/useRukaStore";

export default function LoginPage() {
  const router = useRouter();
  const { profile, hasCreatedProfile, setLoggedIn } = useRukaStore();
  const [email, setEmail] = useState(hasCreatedProfile ? profile.email : "");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoggedIn(true);
    router.push("/inicio");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="Ruka" rightLabel="Acceso" />

      <form onSubmit={handleLogin} className="flex flex-1 flex-col justify-between overflow-y-auto">
        <div className="flex flex-col gap-4 px-4 pt-5">
          <div className="flex flex-col gap-1.5">
            <p className="text-caption-micro text-[var(--color-text-secondary)]">
              BIENVENIDA DE VUELTA
            </p>
            <h1 className="text-h1-pantalla">Inicia sesión en tu hogar</h1>
            <p className="text-item-subtexto text-[var(--color-text-secondary)]">
              Gastos, turnos y despensa compartida en un solo lugar.
            </p>
          </div>

          <FormField
            label="Correo electrónico"
            type="email"
            placeholder="tu@correo.cl"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <FormField
            label="Contraseña"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="flex justify-end">
            <Link
              href="/acceso/recuperar"
              className="text-label-chip text-[var(--color-brand-primary)] hover:underline"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </div>

          <InfoCard
            tone="destacado"
            title="¿Te invitaron a un hogar?"
            message="Puedes escanear el código QR o ingresar el código de invitación directamente."
            href="/acceso/escanear-qr"
          />
        </div>

        <div className="flex flex-col gap-2 px-4 pb-6 pt-4">
          <Button type="submit" variant="primary">
            Iniciar sesión
          </Button>
          <Button href="/acceso/registro" variant="secondary">
            Crear cuenta nueva
          </Button>
        </div>
      </form>
    </div>
  );
}
