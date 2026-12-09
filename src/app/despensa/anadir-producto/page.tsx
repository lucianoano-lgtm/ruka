"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { CategoryChip } from "@/components/ui/CategoryChip";
import { FormField } from "@/components/ui/FormField";
import { InfoCard } from "@/components/ui/InfoCard";
import { type PantryCategory, useRukaStore } from "@/store/useRukaStore";

const categories: PantryCategory[] = ["Refrigerador", "Limpieza", "Despensa Seca"];

export default function AnadirProductoPage() {
  const router = useRouter();
  const { householdName, addPantryItem } = useRukaStore();

  const [name, setName] = useState("Arroz 1 kg");
  const [qtyStr, setQtyStr] = useState("2");
  const [category, setCategory] = useState<PantryCategory>("Despensa Seca");
  const [location, setLocation] = useState("Repisa 2");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const qty = Math.max(0, Number(qtyStr) || 0);
    addPantryItem({
      name: name.trim(),
      quantity: qty,
      unitLabel: qty === 1 ? "ud" : "uds",
      location: location.trim() || "Despensa",
      category,
    });
    router.push("/despensa/producto-anadido");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Despensa" leftHref="/despensa" rightLabel={householdName} />

      <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-3.5 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1">
          <h1 className="text-h1-pantalla">Añade un producto</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Indica dónde guardarlo y cuántas unidades hay.
          </p>
        </div>

        <FormField
          label="Nombre del producto"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <FormField
          label="Cantidad disponible"
          type="number"
          min={0}
          value={qtyStr}
          onChange={(e) => setQtyStr(e.target.value)}
          required
        />

        <div className="flex flex-col gap-2">
          <p className="text-label-chip text-[var(--color-text-primary)]">Categoría</p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <CategoryChip
                key={cat}
                label={cat}
                active={category === cat}
                onClick={() => setCategory(cat)}
              />
            ))}
          </div>
        </div>

        <FormField
          label="Ubicación · opcional"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <InfoCard
          tone="neutro"
          title="Si la cantidad es cero"
          message="El producto se añadirá automáticamente a la lista de compras."
        />

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button type="submit" variant="primary">
            Guardar producto
          </Button>
          <Button href="/despensa" variant="secondary">
            Cancelar
          </Button>
        </div>
      </form>

      <BottomBar active="despensa" />
    </div>
  );
}
