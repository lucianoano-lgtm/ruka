"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { useRukaStore } from "@/store/useRukaStore";

function EliminarProductoContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const { householdName, pantryItems, deletePantryItem } = useRukaStore();

  const item = pantryItems.find((p) => p.id === id) ?? pantryItems[0];

  const handleDelete = () => {
    if (item) {
      deletePantryItem(item.id);
    }
    router.push("/despensa");
  };

  return (
    <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-5">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-h1-pantalla">¿Eliminar producto?</h1>
        <p className="text-item-subtexto text-[var(--color-text-secondary)]">
          Quitarás {item?.name ?? "este producto"} de la despensa de todo {householdName}.
        </p>
      </div>

      <InfoCard
        tone="neutro"
        title={item?.name ?? "Producto"}
        message={`Stock actual: ${item?.quantity ?? 0} ${item?.unitLabel ?? "uds"} · ${item?.category ?? ""}`}
      />

      <InfoCard
        tone="destacado"
        title="La lista de compras se conserva"
        message="Si ya estaba pendiente por comprar, seguirá apareciendo en la lista."
      />

      <p className="text-caption-micro text-[var(--color-text-secondary)]">
        Eliminar no registra una compra ni modifica los gastos del hogar.
      </p>

      <div className="mt-auto flex flex-col gap-2 pt-2">
        <Button href="/despensa" variant="primary">
          Conservar producto
        </Button>
        <Button variant="secondary" onClick={handleDelete}>
          Sí, eliminar de despensa
        </Button>
      </div>
    </div>
  );
}

export default function EliminarProductoPage() {
  const householdName = useRukaStore((s) => s.householdName);

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Despensa" leftHref="/despensa" rightLabel={householdName} />
      <Suspense fallback={<div className="p-4 text-item-subtexto">Cargando...</div>}>
        <EliminarProductoContent />
      </Suspense>
      <BottomBar active="despensa" />
    </div>
  );
}
