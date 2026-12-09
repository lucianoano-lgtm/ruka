"use client";

import { useRouter } from "next/navigation";
import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { ItemCard } from "@/components/ui/ItemCard";
import { useRukaStore } from "@/store/useRukaStore";

export default function CompraConfirmadaPage() {
  const router = useRouter();
  const {
    householdName,
    lastPurchasedInfo,
    pantryItems,
    shoppingList,
    undoLastPurchase,
    incrementPantry,
    decrementPantry,
  } = useRukaStore();

  const updatedItem = pantryItems.find(
    (p) =>
      p.id === lastPurchasedInfo?.pantryItemId ||
      p.name === lastPurchasedInfo?.itemName
  );

  const handleUndo = () => {
    undoLastPurchase();
    router.push("/despensa/lista");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Lista" leftHref="/despensa/lista" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Compra registrada</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            {lastPurchasedInfo?.itemName ?? "El producto"} volvió a la despensa y salió de pendientes.
          </p>
        </div>

        <InfoCard
          tone="destacado"
          title={`✓ Se repusieron ${lastPurchasedInfo?.units ?? 2} unidades`}
          message="El stock ya está actualizado para todo el hogar."
        />

        {updatedItem && (
          <ItemCard
            name={updatedItem.name}
            quantity={updatedItem.quantity}
            unitLabel={updatedItem.unitLabel}
            location={updatedItem.location}
            onIncrement={() => incrementPantry(updatedItem.id)}
            onDecrement={() => decrementPantry(updatedItem.id)}
          />
        )}

        <InfoCard
          tone="neutro"
          title={`Quedan ${shoppingList.length} productos por comprar`}
          message="Puedes seguir tachando pendientes o volver a la despensa."
        />

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button href="/despensa/lista" variant="primary">
            Volver a la lista
          </Button>
          <Button variant="secondary" onClick={handleUndo}>
            Deshacer compra
          </Button>
        </div>
      </div>

      <BottomBar active="despensa" />
    </div>
  );
}
