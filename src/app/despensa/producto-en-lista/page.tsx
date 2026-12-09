"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { useRukaStore } from "@/store/useRukaStore";

function ProductoEnListaContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name") ?? "Detergente 1 L";
  const wasAdded = searchParams.get("added") !== "0";
  const shoppingList = useRukaStore((s) => s.shoppingList);

  return (
    <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-5">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-h1-pantalla">
          {wasAdded ? "Añadido a la lista" : "Ya está en la lista"}
        </h1>
        <p className="text-item-subtexto text-[var(--color-text-secondary)]">
          La compra se comparte con todo el hogar.
        </p>
      </div>

      <InfoCard
        tone="destacado"
        title={`✓ ${name}`}
        message={
          wasAdded
            ? "Se agregó a la lista de compras."
            : "Ya figuraba como pendiente, así que no se duplicó."
        }
      />

      <InfoCard
        tone="neutro"
        title={`Ahora hay ${shoppingList.length} productos pendientes`}
        message="Quien pase por el supermercado puede marcarlo al comprar."
      />

      <InfoCard
        tone="neutro"
        title="El stock no cambió"
        message="Tu despensa actual se mantiene intacta hasta confirmar la compra."
      />

      <div className="mt-auto flex flex-col gap-2 pt-2">
        <Button href="/despensa/lista" variant="primary">
          Ver lista actualizada
        </Button>
        <Button href="/despensa/anadir-a-lista" variant="secondary">
          Añadir otro producto
        </Button>
      </div>
    </div>
  );
}

export default function ProductoEnListaPage() {
  const householdName = useRukaStore((s) => s.householdName);

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Lista" leftHref="/despensa/lista" rightLabel={householdName} />
      <Suspense fallback={<div className="p-4 text-item-subtexto">Cargando...</div>}>
        <ProductoEnListaContent />
      </Suspense>
      <BottomBar active="despensa" />
    </div>
  );
}
