"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BellRing,
  Check,
  ChevronRight,
  Plus,
  Receipt,
  ShoppingBasket,
} from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { HarmonyIndex } from "@/components/ui/HarmonyIndex";
import {
  addDays,
  dueDayOffset,
  dueTime,
  harmonyMood,
  harmonyStats,
  personColor,
  weekdayLong,
  weekdayShort,
} from "@/lib/tareas";
import {
  formatCLP,
  getCurrentUserFirstName,
  useRukaStore,
  type TaskItem,
} from "@/store/useRukaStore";

const DAYS_SHOWN = 7;

function dayTitle(offset: number, date: Date) {
  if (offset === 0) return `Hoy, ${weekdayLong(date)} ${date.getDate()}`;
  if (offset === 1) return `Mañana, ${weekdayLong(date)} ${date.getDate()}`;
  const day = weekdayLong(date);
  return `${day.charAt(0).toUpperCase()}${day.slice(1)} ${date.getDate()}`;
}

export default function InicioPage() {
  const {
    householdName,
    profile,
    tasks,
    baseCompletedTasks,
    baseTotalTasks,
    pendingDebtAmount,
    debtStatus,
    shoppingList,
    toggleTaskComplete,
    showToast,
  } = useRukaStore();

  const firstName = getCurrentUserFirstName(profile.name);
  const isMine = (t: TaskItem) => t.assignee === firstName;
  const { completed, total, pct } = harmonyStats(tasks, baseCompletedTasks, baseTotalTasks);

  // "Hoy" se fija al montar la pantalla.
  const [today] = useState(() => new Date());
  const [selected, setSelected] = useState(0);

  const days = useMemo(
    () =>
      Array.from({ length: DAYS_SHOWN }, (_, offset) => {
        const date = addDays(today, offset);
        const dayTasks = tasks.filter((t) => dueDayOffset(t.dueLabel, today) === offset);
        return { offset, date, tasks: dayTasks };
      }),
    [tasks, today]
  );

  const unscheduled = tasks.filter(
    (t) => !t.completed && dueDayOffset(t.dueLabel, today) === null
  );

  const myPending = tasks
    .filter((t) => isMine(t) && !t.completed)
    .sort(
      (a, b) =>
        (dueDayOffset(a.dueLabel, today) ?? 99) - (dueDayOffset(b.dueLabel, today) ?? 99)
    );
  const nextForMe = myPending[0];

  const selectedDay = days[selected];
  const dayList = [...selectedDay.tasks].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    if (isMine(a) !== isMine(b)) return isMine(a) ? -1 : 1;
    return 0;
  });

  const complete = (task: TaskItem) => {
    const willComplete = !task.completed;
    toggleTaskComplete(task.id);
    if (willComplete) {
      showToast(`¡Bien! «${task.title}» lista`, "Deshacer", "task");
    }
  };

  const nudge = (task: TaskItem) => {
    showToast(`Le mandamos un recordatorio a ${task.assignee}`);
  };

  const owesMoney = debtStatus !== "confirmado" && pendingDebtAmount > 0;

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      {/* Cabecera: perfil a la izquierda, acción rápida a la derecha */}
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--color-border-subtle)]/60 bg-[var(--color-surface-card)] px-4 py-3 md:bg-transparent md:px-8">
        <Link
          href="/ajustes"
          aria-label="Tu perfil y ajustes"
          className="-m-1 flex min-h-[48px] items-center gap-3 rounded-[12px] p-1 transition-colors hover:bg-[var(--color-brand-soft)]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
        >
          <Avatar name={profile.name} size={40} isMe />
          <span className="flex flex-col">
            <span className="text-item-titulo text-[var(--color-text-primary)]">
              Hola, {firstName}
            </span>
            <span className="text-caption-micro text-[var(--color-text-secondary)]">
              {householdName}
            </span>
          </span>
        </Link>
        <Link
          href="/inicio/nueva-tarea"
          aria-label="Agregar tarea"
          className="flex size-12 items-center justify-center rounded-full bg-[var(--color-brand-primary)] text-[var(--color-text-primary)] shadow-sm transition-colors hover:bg-[var(--color-brand-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
        >
          <Plus className="size-5" strokeWidth={2.25} />
        </Link>
      </header>

      <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-4 pb-8 pt-5 md:px-8 md:py-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Lo próximo para ti */}
            <section aria-labelledby="para-ti" className="flex flex-col gap-3">
              <h2 id="para-ti" className="text-h2-seccion">
                Lo próximo para ti
              </h2>
              {nextForMe ? (
                <div className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 flex-col gap-1">
                      <p className="text-item-titulo">{nextForMe.title}</p>
                      <p className="text-item-subtexto text-[var(--color-text-secondary)]">
                        {nextForMe.dueLabel} · {nextForMe.tag}
                      </p>
                    </div>
                    {myPending.length > 1 && (
                      <span className="shrink-0 rounded-full bg-[var(--color-brand-soft)] px-2.5 py-1 text-caption-micro text-[var(--color-text-primary)]">
                        +{myPending.length - 1} esta semana
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => complete(nextForMe)}
                    className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-button)] bg-[var(--color-brand-primary)] px-4 text-label-chip text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-brand-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
                  >
                    <Check className="size-4" strokeWidth={2.5} />
                    Listo, la hice
                  </button>
                </div>
              ) : (
                <div className="rounded-[var(--radius-card)] border border-dashed border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-4">
                  <p className="text-item-titulo">No tienes nada pendiente 🎉</p>
                  <p className="text-item-subtexto text-[var(--color-text-secondary)]">
                    Aprovecha de descansar, o dale una mano a alguien del hogar.
                  </p>
                </div>
              )}
            </section>

            {/* Índice de Armonía compacto */}
            <Link
              href="/inicio/armonia"
              className="flex items-center gap-4 rounded-[var(--radius-card)] bg-[var(--color-brand-soft)] p-4 transition-colors hover:bg-[var(--color-brand-soft)]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
            >
              <HarmonyIndex progress={pct} size="compacto" />
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="text-caption-micro uppercase tracking-wide text-[var(--color-text-secondary)]">
                  Índice de Armonía
                </span>
                <span className="text-item-titulo">{harmonyMood(pct)}</span>
                <span className="text-item-subtexto text-[var(--color-text-secondary)]">
                  {completed} de {total} tareas hechas a tiempo
                </span>
              </span>
              <ChevronRight aria-hidden className="size-5 shrink-0 text-[var(--color-text-secondary)]" />
            </Link>

            {/* Resumen de las otras dimensiones */}
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/gastos"
                className="flex min-h-[88px] flex-col justify-between gap-2 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-3.5 transition-colors hover:border-[var(--color-brand-primary)]"
              >
                <Receipt aria-hidden className="size-5 text-[var(--color-brand-primary-hover)]" />
                <span className="flex flex-col">
                  <span className="text-item-titulo">
                    {owesMoney ? formatCLP(pendingDebtAmount).replace(" CLP", "") : "Al día"}
                  </span>
                  <span className="text-caption-micro text-[var(--color-text-secondary)]">
                    {owesMoney ? "por cobrar en gastos" : "sin cuentas pendientes"}
                  </span>
                </span>
              </Link>
              <Link
                href="/despensa/lista"
                className="flex min-h-[88px] flex-col justify-between gap-2 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-3.5 transition-colors hover:border-[var(--color-brand-primary)]"
              >
                <ShoppingBasket aria-hidden className="size-5 text-[var(--color-brand-primary-hover)]" />
                <span className="flex flex-col">
                  <span className="text-item-titulo">
                    {shoppingList.length > 0
                      ? `${shoppingList.length} ${shoppingList.length === 1 ? "cosa" : "cosas"}`
                      : "Nada"}
                  </span>
                  <span className="text-caption-micro text-[var(--color-text-secondary)]">
                    por comprar
                  </span>
                </span>
              </Link>
            </div>
          </div>

          {/* Semana del hogar: calendario + tareas del día */}
          <section aria-labelledby="semana" className="flex flex-col gap-3 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <h2 id="semana" className="text-h2-seccion">
                La semana en {householdName}
              </h2>
              <Link
                href="/inicio/turnos"
                className="inline-flex min-h-[44px] items-center gap-0.5 rounded-[var(--radius-button)] px-2 text-label-chip text-[var(--color-brand-primary-hover)] hover:bg-[var(--color-brand-soft)]/60"
              >
                Ver todas
                <ChevronRight aria-hidden className="size-4" />
              </Link>
            </div>

            <div
              role="group"
              aria-label="Elige un día"
              className="-mx-4 flex snap-x scroll-px-4 gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-7 md:px-0"
            >
              {days.map(({ offset, date, tasks: dayTasks }) => {
                const active = offset === selected;
                const pending = dayTasks.filter((t) => !t.completed);
                const people = Array.from(new Set(pending.map((t) => t.assignee))).slice(0, 3);
                const mineToday = pending.some(isMine);
                return (
                  <button
                    key={offset}
                    type="button"
                    onClick={() => setSelected(offset)}
                    aria-pressed={active}
                    aria-label={`${dayTitle(offset, date)}: ${
                      pending.length === 0 ? "sin tareas pendientes" : `${pending.length} pendientes`
                    }${mineToday ? ", tienes una" : ""}`}
                    className={`flex min-h-[76px] min-w-[52px] shrink-0 snap-start cursor-pointer flex-col items-center justify-center gap-1 rounded-[14px] border px-2 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)] md:min-w-0 ${
                      active
                        ? "border-[var(--color-text-primary)] bg-[var(--color-text-primary)] text-white"
                        : "border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] text-[var(--color-text-primary)] hover:border-[var(--color-brand-primary)]"
                    }`}
                  >
                    <span
                      className={`text-caption-micro ${
                        active ? "text-white/80" : "text-[var(--color-text-secondary)]"
                      }`}
                    >
                      {offset === 0 ? "Hoy" : weekdayShort(date)}
                    </span>
                    <span className="text-h2-seccion">{date.getDate()}</span>
                    <span className="flex h-2 items-center gap-0.5" aria-hidden>
                      {people.map((p) => (
                        <span
                          key={p}
                          className="size-1.5 rounded-full"
                          style={{
                            background: p === firstName ? "var(--color-brand-primary)" : personColor(p).fg,
                          }}
                        />
                      ))}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-2 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-card)] p-2">
              <p className="px-2 pb-1 pt-2 text-label-chip text-[var(--color-text-secondary)]" aria-live="polite">
                {dayTitle(selectedDay.offset, selectedDay.date)}
              </p>
              {dayList.length === 0 ? (
                <p className="px-2 pb-3 text-item-subtexto text-[var(--color-text-secondary)]">
                  Día libre: nadie tiene tareas. 🌿
                </p>
              ) : (
                <ul className="flex flex-col">
                  {dayList.map((task) => {
                    const mine = isMine(task);
                    const time = dueTime(task.dueLabel);
                    return (
                      <li
                        key={task.id}
                        className={`flex items-center gap-3 rounded-[10px] px-2 py-2.5 ${
                          mine && !task.completed ? "bg-[var(--color-brand-soft)]/60" : ""
                        }`}
                      >
                        <Avatar name={mine ? profile.name : task.assignee} size={36} isMe={mine} />
                        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                          <p
                            className={`text-item-titulo ${
                              task.completed ? "text-[var(--color-text-secondary)] line-through" : ""
                            }`}
                          >
                            {task.title}
                          </p>
                          <p className="text-item-subtexto text-[var(--color-text-secondary)]">
                            {mine ? "Te toca a ti" : `Le toca a ${task.assignee}`}
                            {time ? ` · antes de las ${time}` : ""}
                          </p>
                        </div>
                        {task.completed ? (
                          <button
                            type="button"
                            onClick={() => complete(task)}
                            aria-label={`Marcar «${task.title}» como pendiente`}
                            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--color-status-lleno)] text-white"
                          >
                            <Check className="size-5" strokeWidth={2.5} />
                          </button>
                        ) : mine ? (
                          <button
                            type="button"
                            onClick={() => complete(task)}
                            aria-label={`Marcar «${task.title}» como hecha`}
                            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[var(--color-brand-primary)] bg-white text-[var(--color-brand-primary-hover)] transition-colors hover:bg-[var(--color-brand-soft)]"
                          >
                            <Check className="size-5" strokeWidth={2.5} />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => nudge(task)}
                            aria-label={`Recordarle a ${task.assignee}`}
                            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-surface-canvas)] hover:text-[var(--color-text-primary)]"
                          >
                            <BellRing className="size-[18px]" />
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {unscheduled.length > 0 && (
              <p className="text-caption-micro text-[var(--color-text-secondary)]">
                {unscheduled.length === 1
                  ? "1 tarea más sin día fijo"
                  : `${unscheduled.length} tareas más sin día fijo`}{" "}
                ·{" "}
                <Link href="/inicio/turnos" className="underline underline-offset-2">
                  verlas
                </Link>
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
