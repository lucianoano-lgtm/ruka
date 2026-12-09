"use client";

import { useRouter } from "next/navigation";
import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { useRukaStore } from "@/store/useRukaStore";

const items = [
  { key: "pagos" as const, title: "Pagos y comprobantes", desc: "Avisos cuando alguien adjunta o confirma una transferencia." },
  { key: "turnos" as const, title: "Turnos y recordatorios", desc: "Alertas semanales de tareas asignadas." },
  { key: "compras" as const, title: "Compras y stock agotado", desc: "Cuando un producto llega a 0 o se suma a la lista." },
  { key: "novedades" as const, title: "Consejos y novedades", desc: "Sugerencias para mejorar la convivencia." },
];

export default function NotificacionesPage() {
  const router = useRouter();
  const { householdName, notifications, toggleNotification } = useRukaStore();

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="‹ Ajustes" leftHref="/ajustes" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-3.5 overflow-y-auto px-4 pb-4 pt-5">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-h1-pantalla">Tus notificaciones</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Elige qué novedades quieres recibir de tu hogar.
          </p>
        </div>

        {items.map((item) => {
          const active = notifications[item.key];
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => toggleNotification(item.key)}
              className={`flex cursor-pointer flex-col gap-1.5 rounded-[var(--radius-card)] p-4 text-left transition-colors ${
                active
                  ? "bg-[var(--color-brand-soft)]"
                  : "border border-[var(--color-border-subtle)] bg-white"
              }`}
            >
              <p className="text-item-titulo">
                {active ? "✓ " : "○ "}
                {item.title}
              </p>
              <p className="text-item-subtexto text-[var(--color-text-secondary)]">{item.desc}</p>
            </button>
          );
        })}

        <p className="text-caption-micro text-[var(--color-text-secondary)]">
          Las notificaciones push también dependen del permiso en tu dispositivo.
        </p>

        <div className="mt-auto pt-2">
          <Button variant="primary" onClick={() => router.push("/ajustes/perfil-guardado")}>
            Guardar preferencias
          </Button>
        </div>
      </div>

      <BottomBar active="ajustes" />
    </div>
  );
}
