"use client";

import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { InfoCard } from "@/components/ui/InfoCard";
import { ItemCard } from "@/components/ui/ItemCard";
import { useRukaStore } from "@/store/useRukaStore";

export default function ProductoAnadidoPage() {
  const { householdName, pantryItems, incrementPantry, decrementPantry } = useRukaStore();
  const latest = pantryItems[0];

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Despensa" leftHref="/despensa" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Producto añadido</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Ya está disponible para los integrantes del hogar.
          </p>
        </div>

        <InfoCard
          tone="destacado"
          title={`✓ ${latest?.name ?? "Arroz 1 kg"} guardado`}
          message={`Categoría: ${latest?.category ?? "Despensa Seca"}`}
        />

        {latest && (
          <ItemCard
            name={latest.name}
            quantity={latest.quantity}
            unitLabel={latest.unitLabel}
            location={latest.location}
            onIncrement={() => incrementPantry(latest.id)}
            onDecrement={() => decrementPantry(latest.id)}
          />
        )}

        <InfoCard
          tone="neutro"
          title="Lista de compras sin cambios"
          message="Si el stock baja a 0, aparecerá automáticamente en compras."
        />

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button href="/despensa" variant="primary">
            Volver a la despensa
          </Button>
          <Button href="/despensa/anadir-producto" variant="secondary">
            Añadir otro producto
          </Button>
        </div>
      </div>

      <BottomBar active="despensa" />
    </div>
  );
}
