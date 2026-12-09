"use client";

import { useRouter } from "next/navigation";
import { ScanLine } from "lucide-react";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";

export default function EscanearQRPage() {
  const router = useRouter();

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Acceso" leftHref="/acceso/login" rightLabel="Invitación" />

      <div className="flex flex-1 flex-col justify-between overflow-y-auto">
        <div className="flex flex-col gap-4 px-4 pt-5">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-h1-pantalla">Escanea la invitación</h1>
            <p className="text-item-subtexto text-[var(--color-text-secondary)]">
              Apunta al QR que te compartió la administración de tu hogar.
            </p>
          </div>

          <div className="flex h-[224px] w-full flex-col items-center justify-center rounded-[var(--radius-card)] bg-[#18181b] p-6 text-center text-white">
            <div className="flex w-full max-w-[260px] flex-col items-center gap-3 rounded-[var(--radius-card)] border-2 border-dashed border-[var(--color-brand-primary)] px-6 py-7">
              <ScanLine className="size-10 text-[var(--color-brand-primary)]" />
              <p className="text-item-subtexto text-zinc-200">
                Centra el código dentro del recuadro
              </p>
            </div>
          </div>

          <InfoCard
            tone="neutro"
            title="Acceso a la cámara"
            message="En este prototipo puedes simular el escaneo directo o ingresar el código manualmente."
          />
        </div>

        <div className="flex flex-col gap-2 px-4 pb-6 pt-4">
          <Button variant="primary" onClick={() => router.push("/acceso/unirse-hogar")}>
            Permitir acceso a cámara
          </Button>
          <Button href="/acceso/unirse-hogar" variant="secondary">
            Ingresar código manualmente
          </Button>
        </div>
      </div>
    </div>
  );
}
