"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { Upload } from "lucide-react";
import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { formatCLP, useRukaStore } from "@/store/useRukaStore";

export default function SubirComprobantePage() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const { householdName, pendingDebtAmount, attachReceipt } = useRukaStore();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      attachReceipt(file.name);
      router.push("/gastos/comprobante-adjunto");
    }
  };

  const handleDemoSelect = () => {
    attachReceipt("transferencia_depto402.pdf");
    router.push("/gastos/comprobante-adjunto");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Liquidar" leftHref="/gastos/liquidar" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Adjunta tu comprobante</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Transferencia de Carlos a Sofía por {formatCLP(pendingDebtAmount)}.
          </p>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.pdf"
          className="hidden"
          onChange={handleFileChange}
        />

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex cursor-pointer flex-col items-start gap-2 rounded-[var(--radius-card)] border-2 border-dashed border-[var(--color-brand-primary)] bg-white p-6 text-left transition-colors hover:bg-[var(--color-brand-soft)]/40"
        >
          <div className="flex items-center gap-2 text-h2-seccion text-[var(--color-text-primary)]">
            <Upload className="size-5 text-[var(--color-brand-primary)]" />
            <span>Selecciona un archivo</span>
          </div>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            JPG, PNG o PDF · Máximo 10 MB
          </p>
          <p className="text-caption-micro text-[var(--color-text-secondary)]">
            El comprobante debe mostrar el monto, la fecha y el destinatario.
          </p>
        </button>

        <InfoCard
          tone="neutro"
          title="Antes de enviar"
          message="Podrás revisar el archivo adjunto antes de notificárselo a Sofía."
        />

        <p className="text-caption-micro text-[var(--color-text-secondary)]">
          Todavía no hay un archivo adjunto. También puedes usar el archivo de demostración abajo.
        </p>

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button variant="primary" onClick={handleDemoSelect}>
            Seleccionar comprobante (demo)
          </Button>
          <Button href="/gastos/liquidar" variant="secondary">
            Volver a datos bancarios
          </Button>
        </div>
      </div>

      <BottomBar active="gastos" />
    </div>
  );
}
