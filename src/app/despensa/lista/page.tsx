"use client";

import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { useRukaStore } from "@/store/useRukaStore";

export default function ListaComprasPage() {
  const { householdName, shoppingList } = useRukaStore();

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Despensa" leftHref="/despensa" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-3.5 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1">
          <h1 className="text-h1-pantalla">Lista de compras</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            {shoppingList.length} productos pendientes para {householdName}.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {shoppingList.length > 0 ? (
            shoppingList.map((item) => (
              <InfoCard
                key={item.id}
                tone="neutro"
                title={`○  ${item.name}`}
                message={`${item.category} · Cantidad sugerida: ${item.quantityToBuy} · Toca para confirmar compra`}
                href={`/despensa/confirmar-compra?id=${item.id}`}
              />
            ))
          ) : (
            <InfoCard
              tone="destacado"
              title="✓ Lista al día"
              message="No quedan productos pendientes por comprar."
            />
          )}
        </div>

        <p className="text-caption-micro text-[var(--color-text-secondary)]">
          Selecciona un producto al comprarlo. Después confirma las unidades para reponer la despensa.
        </p>

        <div className="mt-auto pt-2">
          <Button href="/despensa/anadir-a-lista" variant="primary">
            Añadir a la lista
          </Button>
        </div>
      </div>

      <BottomBar active="despensa" />
    </div>
  );
}
