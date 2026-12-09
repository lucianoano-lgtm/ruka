"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BottomBar } from "@/components/layout/BottomBar";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { InfoCard } from "@/components/ui/InfoCard";
import { useRukaStore } from "@/store/useRukaStore";

const settingsLinks = [
  { label: "Integrantes y roles", href: "/ajustes/integrantes" },
  { label: "Notificaciones", href: "/ajustes/notificaciones" },
  { label: "Reglas de reparto", href: "/ajustes/reglas-prorrateo" },
  { label: "Privacidad", href: "/ajustes/privacidad" },
  { label: "Soporte", href: "/ajustes/soporte" },
  { label: "Cerrar sesión", href: "/ajustes/cerrar-sesion", danger: true },
];

export default function AjustesPage() {
  const router = useRouter();
  const { householdName, profile, updateProfile } = useRukaStore();

  const [form, setForm] = useState(profile);

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(form);
    router.push("/ajustes/perfil-guardado");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="Ajustes" rightLabel={householdName} />

      <form
        onSubmit={handleSave}
        className="flex flex-1 flex-col gap-5 overflow-y-auto px-4 pb-6 pt-5 md:px-8 md:py-6"
      >
        <div className="flex flex-col gap-1">
          <h1 className="text-h1-pantalla">Tu perfil y cuenta</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Estos datos permiten identificarte y recibir transferencias.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Accesos de ajustes del hogar */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            <p className="text-h2-seccion text-[var(--color-text-primary)]">Ajustes del hogar</p>
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
              {settingsLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-[var(--radius-button)] border border-[var(--color-border-subtle)] bg-white px-3.5 py-2.5 text-label-chip transition-colors hover:border-[var(--color-brand-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)] ${
                    item.danger
                      ? "text-[var(--color-status-agotado)]"
                      : "text-[var(--color-text-primary)]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Formulario de perfil y cuenta bancaria */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            <FormField
              label="Nombre completo"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <FormField
              label="Correo electrónico"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FormField
                label="Banco"
                value={form.bank}
                onChange={(e) => setForm({ ...form, bank: e.target.value })}
              />
              <FormField
                label="Tipo de cuenta"
                value={form.accountType}
                onChange={(e) => setForm({ ...form, accountType: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FormField
                label="RUT"
                value={form.rut}
                onChange={(e) => setForm({ ...form, rut: e.target.value })}
              />
              <FormField
                label="Número de cuenta"
                value={form.accountNumber}
                onChange={(e) => setForm({ ...form, accountNumber: e.target.value })}
              />
            </div>

            <InfoCard
              tone="neutro"
              title="Datos ficticios para revisión"
              message="Esta ficha bancaria se muestra en el flujo de liquidación de deudas."
            />

            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <Button type="submit" variant="primary">
                Guardar cambios
              </Button>
              <Button href="/inicio" variant="secondary">
                Cancelar
              </Button>
            </div>
          </div>
        </div>
      </form>

      <BottomBar active="ajustes" />
    </div>
  );
}
