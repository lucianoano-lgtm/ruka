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

export default function AnadirAListaPage() {
  const router = useRouter();
  const { householdName, addToShoppingList } = useRukaStore();

  const [name, setName] = useState("Detergente 1 L");
  const [qtyStr, setQtyStr] = useState("1");
  const [category, setCategory] = useState<PantryCategory>("Limpieza");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const added = addToShoppingList(name, Math.max(1, Number(qtyStr) || 1), category);
    router.push(`/despensa/producto-en-lista?added=${added ? "1" : "0"}&name=${encodeURIComponent(name.trim())}`);
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Lista" leftHref="/despensa/lista" rightLabel={householdName} />

      <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-3.5 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1">
          <h1 className="text-h1-pantalla">Añade a la lista</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Para compras planificadas, aunque todavía quede stock.
          </p>
        </div>

        <FormField
          label="Producto"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <FormField
          label="Cantidad a comprar"
          type="number"
          min={1}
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

        <InfoCard
          tone="neutro"
          title="Sin duplicar productos"
          message="Si el producto ya está pendiente, te avisaremos para evitar compras repetidas."
        />

        <div className="mt-auto flex flex-col gap-2 pt-2">
          <Button type="submit" variant="primary">
            Añadir a compras
          </Button>
          <Button href="/despensa/lista" variant="secondary">
            Cancelar
          </Button>
        </div>
      </form>

      <BottomBar active="despensa" />
    </div>
  );
}
