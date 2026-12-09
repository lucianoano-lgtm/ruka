import Link from "next/link";
import { QrCode } from "lucide-react";
import { RukaLogo } from "@/components/brand/RukaLogo";
import { Button } from "@/components/ui/Button";
import { DimensionChips } from "@/components/onboarding/DimensionChips";

/** Intro: qué es Ruka en una frase y las tres puertas de entrada. */
export default function BienvenidaPage() {
  return (
    <div className="flex flex-1 flex-col overflow-y-auto bg-[var(--color-surface-canvas)]">
      <header className="flex h-[60px] shrink-0 items-center justify-between px-5">
        <RukaLogo size={30} withWordmark />
        <Link
          href="/acceso/onboarding?volver=/acceso/bienvenida"
          className="inline-flex min-h-[44px] items-center rounded-[var(--radius-button)] px-2 text-label-chip text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
        >
          ¿Cómo funciona?
        </Link>
      </header>

      <main className="flex flex-1 flex-col justify-between gap-6 px-5 pb-6">
        <div className="flex flex-1 flex-col justify-center gap-5 pt-2">
          <DimensionChips />
          <div className="flex flex-col gap-2 text-center">
            <h1 className="text-[26px] font-bold leading-[32px] tracking-tight">
              Tu hogar, en armonía
            </h1>
            <p className="mx-auto max-w-[320px] text-[15px] leading-[22px] text-[var(--color-text-secondary)]">
              Ruka junta las tareas, los gastos compartidos y la despensa de tu hogar en un solo
              lugar, para que convivir con tus roomies sea más simple.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <Button href="/acceso/registro" variant="primary">
            Crear cuenta
          </Button>
          <Button href="/acceso/login" variant="secondary">
            Ya tengo cuenta · Iniciar sesión
          </Button>
          <Link
            href="/acceso/escanear-qr"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-button)] text-label-chip text-[var(--color-text-primary)] hover:bg-[var(--color-brand-soft)]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
          >
            <QrCode className="size-4 text-[var(--color-brand-primary)]" aria-hidden="true" />
            Tengo un código de invitación
          </Link>
        </div>
      </main>
    </div>
  );
}
