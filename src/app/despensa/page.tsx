"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { CategoryChip } from "@/components/ui/CategoryChip";
import { InfoCard } from "@/components/ui/InfoCard";
import { ItemCard } from "@/components/ui/ItemCard";
import { type PantryCategory, useRukaStore } from "@/store/useRukaStore";

const categories: PantryCategory[] = ["Refrigerador", "Limpieza", "Despensa Seca"];

export default function DespensaPage() {
  const router = useRouter();
  const {
    householdName,
    pantryItems,
    shoppingList,
    incrementPantry,
    decrementPantry,
  } = useRukaStore();

  const [activeCategory, setActiveCategory] = useState<PantryCategory>("Refrigerador");

  const visibleItems = pantryItems.filter((item) => item.category === activeCategory);
  const outOfStockItems = visibleItems.filter((item) => item.quantity === 0);

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="Despensa" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-6 pt-5 md:px-8 md:py-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-h1-pantalla">Despensa compartida</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            {outOfStockItems.length > 0
              ? "La despensa y la lista de compras están actualizadas."
              : "El stock se comparte con todo el hogar."}
          </p>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => {
            const catItems = pantryItems.filter((item) => item.category === cat);
            const hasOutOfStock = catItems.some((item) => item.quantity === 0);
            return (
              <CategoryChip
                key={cat}
                label={cat}
                count={catItems.length}
                hasAlert={hasOutOfStock}
                active={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
              />
            );
          })}
        </div>

        {outOfStockItems.length > 0 && (
          <InfoCard
            tone="destacado"
            title={
              outOfStockItems.length === 1
                ? `✓ ${outOfStockItems[0].name} pasó a la lista de compras`
                : `✓ ${outOfStockItems.length} productos agotados pasaron a la lista`
            }
            message="No se añadirán duplicados si vuelves a ajustar el contador."
          />
        )}

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {visibleItems.length > 0 ? (
            visibleItems.map((item) => (
              <ItemCard
                key={item.id}
                name={item.name}
                quantity={item.quantity}
                unitLabel={item.unitLabel}
                location={item.location}
                onIncrement={() => incrementPantry(item.id)}
                onDecrement={() => decrementPantry(item.id)}
                onDelete={() => router.push(`/despensa/eliminar?id=${item.id}`)}
              />
            ))
          ) : (
            <InfoCard
              tone="neutro"
              className="md:col-span-2"
              title={`Sin productos en ${activeCategory}`}
              message="Usa el botón de abajo para añadir un producto a esta categoría."
            />
          )}
        </div>

        <InfoCard
          tone="neutro"
          title={`Lista de compras · ${shoppingList.length} pendientes`}
          message="Al bajar un producto de 1 a 0 pasa automáticamente a compras."
          href="/despensa/lista"
        />

        <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row">
          <Button href="/despensa/lista" variant="primary">
            Ver lista de compras ({shoppingList.length})
          </Button>
          <Button href="/despensa/anadir-producto" variant="secondary">
            Añadir producto
          </Button>
        </div>
      </div>

      <BottomBar active="despensa" />
    </div>
  );
}
