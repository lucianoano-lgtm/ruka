"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { QrCode } from "lucide-react";
import { RukaLogo } from "@/components/brand/RukaLogo";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { useRukaStore } from "@/store/useRukaStore";

/** «lucia.perez@correo.cl» → «Lucia». Solo para la demo sin backend. */
function nameFromEmail(email: string) {
  const raw = email.split("@")[0]?.split(/[._-]/)[0] ?? "";
  return raw ? raw.charAt(0).toUpperCase() + raw.slice(1) : "";
}

export default function LoginPage() {
  const router = useRouter();
  const {
    profile,
    hasCreatedProfile,
    setLoggedIn,
    createUserProfile,
    setRoomiesJoined,
    setHasSeenOnboarding,
  } = useRukaStore();
  const [email, setEmail] = useState(hasCreatedProfile ? profile.email : "");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Prototipo: si no hay perfil guardado en este dispositivo, se crea uno con los datos de la demo.
    if (!hasCreatedProfile) {
      createUserProfile(nameFromEmail(email), email);
      setRoomiesJoined(true);
      // Quien ya tenía cuenta conoce Ruka: no le mostramos el recorrido (puede verlo desde Ajustes).
      setHasSeenOnboarding(true);
    }
    setLoggedIn(true);
    router.push("/inicio");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Volver" leftHref="/acceso/bienvenida" rightLabel="Iniciar sesión" />

      <form onSubmit={handleLogin} className="flex flex-1 flex-col justify-between overflow-y-auto">
        <div className="flex flex-col gap-4 px-5 pt-5">
          <div className="flex items-start gap-3">
            <RukaLogo size={40} title="" className="shrink-0" />
            <div className="flex flex-col gap-1">
              <h1 className="text-h1-pantalla">Qué bueno verte de nuevo</h1>
              <p className="text-item-subtexto text-[var(--color-text-secondary)]">
                Entra para ver las tareas, los gastos y la despensa de tu hogar.
              </p>
            </div>
          </div>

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
            label="Contraseña"
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="flex justify-end">
            <Link
              href="/acceso/recuperar"
              className="inline-flex min-h-[44px] items-center text-label-chip text-[var(--color-text-primary)] underline decoration-[var(--color-brand-primary)] decoration-2 underline-offset-4"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </div>

          <Link
            href="/acceso/escanear-qr"
            className="flex items-center gap-3 rounded-[var(--radius-card)] bg-[var(--color-brand-soft)] p-4 transition-colors hover:bg-[var(--color-brand-soft)]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-white">
              <QrCode className="size-5 text-[var(--color-brand-primary)]" aria-hidden="true" />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-item-titulo">¿Te invitaron a un hogar?</span>
              <span className="text-item-subtexto text-[var(--color-text-secondary)]">
                Escanea el QR o ingresa el código de invitación.
              </span>
            </span>
          </Link>
        </div>

        <div className="flex flex-col gap-2 px-5 pb-6 pt-4">
          <Button type="submit" variant="primary">
            Iniciar sesión
          </Button>
          <Button href="/acceso/registro" variant="ghost">
            ¿Primera vez? Crear cuenta
          </Button>
        </div>
      </form>
    </div>
  );
}
