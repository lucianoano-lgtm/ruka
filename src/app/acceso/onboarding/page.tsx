"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronRight,
  Home,
  ListChecks,
  Package,
  Receipt,
  Settings,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import { RukaLogo } from "@/components/brand/RukaLogo";
import { Button } from "@/components/ui/Button";
import { HarmonyIndex } from "@/components/ui/HarmonyIndex";
import { harmonyStats } from "@/lib/tareas";
import { useSnapCarousel } from "@/components/onboarding/useSnapCarousel";
import { useRukaStore } from "@/store/useRukaStore";

/* ---------- Diapositivas ---------- */

function SlideFrame({
  visual,
  title,
  children,
}: {
  visual: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 overflow-y-auto px-6 py-4 text-center">
      <div className="flex w-full justify-center">{visual}</div>
      <div className="flex flex-col gap-2">
        <h2 className="text-[24px] font-bold leading-[30px] tracking-tight">{title}</h2>
        <div className="mx-auto max-w-[330px] text-[15px] leading-[22px] text-[var(--color-text-secondary)]">
          {children}
        </div>
      </div>
    </div>
  );
}

const dimensions: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: ListChecks,
    title: "Tareas y turnos",
    text: "Repartan quién hace qué y marquen lo que ya está listo.",
  },
  {
    icon: Receipt,
    title: "Gastos compartidos",
    text: "Anota lo que pagaste y Ruka calcula cuánto le toca a cada uno.",
  },
  {
    icon: Package,
    title: "Despensa",
    text: "Sepan qué queda en casa y armen la lista de compras entre todos.",
  },
];

const navTabs: { id: string; label: string; icon: LucideIcon; hint: string }[] = [
  { id: "inicio", label: "Inicio", icon: Home, hint: "Tus tareas del día y el Índice de Armonía." },
  { id: "gastos", label: "Gastos", icon: Receipt, hint: "Quién pagó qué y cuánto se debe." },
  { id: "despensa", label: "Despensa", icon: Package, hint: "Lo que hay en casa y la lista de compras." },
  { id: "ajustes", label: "Ajustes", icon: Settings, hint: "Tu perfil, tus roomies y el plan del hogar." },
];

/** Mini maqueta de la navbar que va resaltando cada pestaña. */
function NavbarMock({ active: visible }: { active: boolean }) {
  const [tab, setTab] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!visible || !auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setTab((t) => (t + 1) % navTabs.length), 1700);
    return () => clearInterval(timer);
  }, [visible, auto]);

  const current = navTabs[tab];

  return (
    <div className="flex w-full max-w-[320px] flex-col gap-3 text-left">
      <div className="overflow-hidden rounded-[22px] border border-[var(--color-border-subtle)] bg-white shadow-sm">
        <div className="flex h-[104px] flex-col justify-center gap-2 bg-[var(--color-surface-canvas)] px-4">
          <p className="text-caption-micro text-[var(--color-text-secondary)]">ESTÁS EN</p>
          <p className="flex items-center gap-2 text-item-titulo">
            <current.icon className="size-4 text-[var(--color-brand-primary)]" aria-hidden="true" />
            {current.label}
          </p>
          <p aria-live="polite" className="text-item-subtexto text-[var(--color-text-secondary)]">
            {current.hint}
          </p>
        </div>
        <div className="flex border-t border-[var(--color-border-subtle)] px-1 py-1">
          {navTabs.map(({ id, label, icon: Icon }, i) => {
            const on = i === tab;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={on}
                aria-label={`Pestaña ${label}`}
                onClick={() => {
                  setAuto(false);
                  setTab(i);
                }}
                className={`flex min-h-[48px] flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-brand-primary)] ${
                  on ? "bg-[var(--color-brand-soft)]" : ""
                }`}
              >
                <Icon
                  aria-hidden="true"
                  className={`size-5 ${on ? "text-[var(--color-brand-primary)]" : "text-[var(--color-text-secondary)]"}`}
                  strokeWidth={on ? 2.25 : 1.75}
                />
                <span
                  className={`text-caption-micro ${on ? "text-[var(--color-brand-primary)]" : "text-[var(--color-text-secondary)]"}`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <p className="text-caption-micro text-[var(--color-text-secondary)]">
        Toca una pestaña para ver qué encuentras ahí.
      </p>
    </div>
  );
}

const harmonyBoosts: { icon: LucideIcon; text: string }[] = [
  { icon: ListChecks, text: "Cada tarea cumplida lo hace subir" },
  { icon: Receipt, text: "Los gastos al día también suman" },
  { icon: Users, text: "Mientras más participan todos, más sube" },
];

/* ---------- Página ---------- */

const SLIDE_COUNT = 4;

function safeReturnPath(): string | null {
  if (typeof window === "undefined") return null;
  const value = new URLSearchParams(window.location.search).get("volver");
  return value && value.startsWith("/") && !value.startsWith("//") ? value : null;
}

export default function OnboardingPage() {
  const router = useRouter();
  const { hasCreatedProfile, setHasSeenOnboarding, tasks, baseCompletedTasks, baseTotalTasks } =
    useRukaStore();
  // El mismo índice que verás en Inicio.
  const { pct: harmonyPct } = harmonyStats(tasks, baseCompletedTasks, baseTotalTasks);
  const { ref, index, goTo, onScroll } = useSnapCarousel(SLIDE_COUNT);
  const [returnPath, setReturnPath] = useState<string | null>(null);

  useEffect(() => {
    setReturnPath(safeReturnPath());
  }, []);

  const isLast = index === SLIDE_COUNT - 1;

  const finish = () => {
    if (hasCreatedProfile) setHasSeenOnboarding(true);
    router.replace(returnPath ?? (hasCreatedProfile ? "/inicio" : "/acceso/bienvenida"));
  };

  const slides: { label: string; content: ReactNode }[] = [
    {
      label: "Qué es Ruka",
      content: (
        <SlideFrame
          title="Convivir en armonía"
          visual={
            <div className="flex size-[168px] items-center justify-center rounded-full bg-[var(--color-brand-soft)]">
              <RukaLogo size={96} title="" />
            </div>
          }
        >
          <p>
            Ruka es el lugar donde tu hogar se pone de acuerdo: quién hace qué, quién pagó qué y
            qué falta en la despensa. Sin planillas ni grupos eternos de WhatsApp.
          </p>
        </SlideFrame>
      ),
    },
    {
      label: "Las tres dimensiones",
      content: (
        <SlideFrame
          title="Tres cosas, un solo lugar"
          visual={
            <ul className="flex w-full max-w-[330px] flex-col gap-2.5 text-left">
              {dimensions.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="flex items-start gap-3 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-white p-3.5"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[var(--color-brand-soft)]">
                    <Icon className="size-5 text-[var(--color-brand-primary)]" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <span className="text-item-titulo">{title}</span>
                    <span className="text-item-subtexto text-[var(--color-text-secondary)]">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          }
        >
          <p>Todo lo que se comparte en la casa, ordenado en tres partes.</p>
        </SlideFrame>
      ),
    },
    {
      label: "La barra de abajo",
      content: (
        <SlideFrame title="Todo está en la barra de abajo" visual={<NavbarMock active={index === 2} />}>
          <p>Desde cualquier pantalla saltas a tus tareas, a los gastos o a la despensa con un toque.</p>
        </SlideFrame>
      ),
    },
    {
      label: "Índice de Armonía",
      content: (
        <SlideFrame
          title="El Índice de Armonía"
          visual={
            <div className="flex w-full max-w-[330px] flex-col items-center gap-4 rounded-[20px] bg-[var(--color-brand-soft)] p-5">
              <HarmonyIndex progress={harmonyPct} />
              <ul className="flex w-full flex-col gap-2 text-left">
                {harmonyBoosts.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-2.5 text-item-subtexto text-[var(--color-text-primary)]">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white">
                      <Icon className="size-4 text-[var(--color-brand-primary)]" aria-hidden="true" />
                    </span>
                    {text}
                    <TrendingUp className="ml-auto size-4 shrink-0 text-[var(--color-status-lleno)]" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </div>
          }
        >
          <p>Es el termómetro de tu hogar: sube cuando todos participan y cumplen lo suyo.</p>
        </SlideFrame>
      ),
    },
  ];

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[var(--color-surface-canvas)]">
      <header className="flex h-[60px] shrink-0 items-center justify-between px-4">
        <RukaLogo size={28} withWordmark />
        {!isLast ? (
          <button
            type="button"
            onClick={finish}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-[var(--radius-button)] px-3 text-label-chip text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]"
          >
            Saltar
          </button>
        ) : (
          <span className="min-h-[44px]" />
        )}
      </header>

      <section
        aria-roledescription="carrusel"
        aria-label="Cómo funciona Ruka"
        className="flex min-h-0 flex-1 flex-col"
      >
        <div
          ref={ref}
          onScroll={onScroll}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              goTo(index + 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              goTo(index - 1);
            }
          }}
          className="ruka-no-scrollbar relative flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto overscroll-x-contain focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-brand-primary)]"
        >
          {slides.map((slide, i) => (
            <div
              key={slide.label}
              role="group"
              aria-roledescription="diapositiva"
              aria-label={`${i + 1} de ${SLIDE_COUNT}: ${slide.label}`}
              inert={i !== index}
              className="w-full shrink-0 snap-center snap-always"
            >
              {slide.content}
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 px-5 pb-6 pt-3">
          <div className="flex justify-center gap-1" role="group" aria-label="Elegir diapositiva">
            {slides.map((slide, i) => (
              <button
                key={slide.label}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Ir a la diapositiva ${i + 1}: ${slide.label}`}
                aria-current={i === index ? "step" : undefined}
                className="flex size-[44px] cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--color-brand-primary)]"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                    i === index ? "w-6 bg-[var(--color-brand-primary)]" : "w-2 bg-[var(--color-border-subtle)]"
                  }`}
                />
              </button>
            ))}
          </div>

          {isLast ? (
            <Button variant="primary" onClick={finish}>
              {returnPath ? "Listo" : hasCreatedProfile ? "Ir a mi hogar" : "Volver"}
            </Button>
          ) : (
            <Button variant="primary" onClick={() => goTo(index + 1)}>
              Siguiente <ChevronRight className="ml-1 size-4" aria-hidden="true" />
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}
