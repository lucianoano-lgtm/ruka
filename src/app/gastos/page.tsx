"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { BellRing, ChevronRight, FlaskConical, Plus } from "lucide-react";
import { RukaHeader } from "@/components/layout/RukaHeader";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import {
  formatCLP,
  getCurrentUserFirstName,
  saldo,
  useRukaStore,
} from "@/store/useRukaStore";

const sinCLP = (n: number) => formatCLP(n).replace(" CLP", "");

export default function GastosResumenPage() {
  const router = useRouter();
  const state = useRukaStore();
  const { householdName, profile, expenses, showToast, simulateRoommateReceipt, confirmPaymentReceived } =
    state;
  const me = getCurrentUserFirstName(profile.name);
  const { direction, amount, other, inReview } = saldo(state);

  const recent = expenses.filter((e) => e.status === "publicado").slice(0, 4);
  const drafts = expenses.filter((e) => e.status === "borrador").length;

  const hero = {
    teDeben: {
      label: `${other} te debe`,
      note: inReview
        ? `${other} te mandó el comprobante. Revísalo y confirma si te llegó.`
        : "Por los gastos compartidos que pagaste tú.",
    },
    debes: {
      label: `Le debes a ${other}`,
      note: inReview
        ? `Ya mandaste tu comprobante. Falta que ${other} confirme que le llegó.`
        : `Por los gastos que pagó ${other}.`,
    },
    alDia: {
      label: "Están al día",
      note: "Nadie le debe a nadie. Así da gusto. ✨",
    },
  }[direction];

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <RukaHeader leftLabel="Gastos" rightLabel={householdName} />

      <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-4 pb-6 pt-5 md:px-8 md:py-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-h1-pantalla">Cuentas claras</h1>
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
            Lo que pagó cada uno y cuánto falta para quedar a mano.
          </p>
        </div>

        {/* Saldo con dirección: quién le debe a quién */}
        <section
          aria-label="Saldo"
          className="flex flex-col gap-3 rounded-[var(--radius-card)] bg-[var(--color-brand-soft)] p-5"
        >
          <div className="flex items-center gap-2">
            {direction !== "alDia" && <Avatar name={other} size={28} />}
            <p className="text-label-chip text-[var(--color-text-secondary)]">{hero.label}</p>
          </div>
          {direction !== "alDia" && <p className="text-display-armonia">{sinCLP(amount)}</p>}
          <p className="text-item-subtexto text-[var(--color-text-secondary)]">{hero.note}</p>

          {direction === "teDeben" && !inReview && (
            <Button variant="secondary" onClick={() => showToast(`Le mandamos un recordatorio a ${other}`)}>
              <BellRing aria-hidden className="size-4" /> Recordarle a {other}
            </Button>
          )}
          {direction === "teDeben" && inReview && (
            <Button href="/gastos/revisar-comprobante" variant="primary">
              Revisar comprobante de {other}
            </Button>
          )}
          {direction === "debes" && !inReview && (
            <Button href="/gastos/liquidar" variant="primary">
              Pagarle a {other}
            </Button>
          )}
        </section>

        <Button href="/gastos/prorrateo" variant="primary">
          <Plus aria-hidden className="size-4" /> Registrar un gasto
        </Button>

        {/* Movimientos recientes */}
        <section aria-labelledby="movimientos" className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <h2 id="movimientos" className="text-h2-seccion">
              Últimos gastos
            </h2>
            <Link
              href="/gastos/detalle"
              className="inline-flex min-h-[44px] items-center gap-0.5 rounded-[var(--radius-button)] px-2 text-label-chip text-[var(--color-brand-primary-hover)] hover:bg-[var(--color-brand-soft)]/60"
            >
              Ver todo{drafts > 0 ? ` · ${drafts} borrador${drafts > 1 ? "es" : ""}` : ""}
              <ChevronRight aria-hidden className="size-4" />
            </Link>
          </div>
          {recent.length === 0 ? (
            <p className="text-item-subtexto text-[var(--color-text-secondary)]">
              Todavía no hay gastos. El primero que pague algo para la casa, que lo anote acá.
            </p>
          ) : (
            <ul className="flex flex-col divide-y divide-[var(--color-border-subtle)] rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)]">
              {recent.map((e) => {
                const paidByMe = e.paidBy === me;
                const otherShare = Math.round((e.amount * e.carlosPct) / 100);
                return (
                  <li key={e.id} className="flex items-center gap-3 px-3.5 py-3">
                    <Avatar name={paidByMe ? profile.name : e.paidBy} size={36} isMe={paidByMe} />
                    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <p className="truncate text-item-titulo">{e.title}</p>
                      <p className="text-item-subtexto text-[var(--color-text-secondary)]">
                        {paidByMe ? "Pagaste tú" : `Pagó ${e.paidBy}`} · {sinCLP(e.amount)}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 text-label-chip ${
                        paidByMe ? "text-[var(--color-status-lleno)]" : "text-[var(--color-text-primary)]"
                      }`}
                      aria-label={paidByMe ? `Te deben ${sinCLP(otherShare)}` : `Debes ${sinCLP(otherShare)}`}
                    >
                      {paidByMe ? "+" : "−"}
                      {sinCLP(otherShare)}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Atajos de la demo: simulan lo que haría la otra persona */}
        {direction !== "alDia" && (
          <div className="mt-auto flex flex-col gap-1 rounded-[var(--radius-card)] border border-dashed border-[var(--color-border-subtle)] p-3">
            <p className="flex items-center gap-1.5 text-caption-micro text-[var(--color-text-secondary)]">
              <FlaskConical aria-hidden className="size-3.5" /> Modo demo · simula lo que haría {other}
            </p>
            {direction === "teDeben" && !inReview && (
              <Button variant="ghost" onClick={simulateRoommateReceipt}>
                {other} te paga y sube su comprobante
              </Button>
            )}
            {direction === "debes" && inReview && (
              <Button
                variant="ghost"
                onClick={() => {
                  confirmPaymentReceived();
                  router.push("/gastos/pago-confirmado");
                }}
              >
                {other} confirma que le llegó tu pago
              </Button>
            )}
            {((direction === "teDeben" && inReview) || (direction === "debes" && !inReview)) && (
              <p className="px-1 text-caption-micro text-[var(--color-text-secondary)]">
                Ahora te toca a ti: usa el botón de arriba.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
