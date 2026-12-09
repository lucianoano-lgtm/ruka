"use client";

import { useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { RukaLogo } from "@/components/brand/RukaLogo";
import { useRukaStore } from "@/store/useRukaStore";

const SPLASH_MS = 1800;

/** Splash de marca: avanza solo a los ~1,8 s o con un toque. */
export default function SplashPage() {
  const router = useRouter();
  const done = useRef(false);

  const next = useCallback(() => {
    if (done.current) return;
    done.current = true;
    const { hasCreatedProfile, isLoggedIn, hasSeenOnboarding } = useRukaStore.getState();
    if (hasCreatedProfile && isLoggedIn) {
      router.replace(hasSeenOnboarding ? "/inicio" : "/acceso/onboarding");
    } else {
      router.replace("/acceso/bienvenida");
    }
  }, [router]);

  useEffect(() => {
    router.prefetch("/acceso/bienvenida");
    const timer = setTimeout(next, SPLASH_MS);
    return () => clearTimeout(timer);
  }, [next, router]);

  return (
    <button
      type="button"
      onClick={next}
      aria-label="Ruka. Toca para continuar"
      className="flex flex-1 cursor-pointer flex-col items-center justify-center gap-5 bg-[var(--color-brand-primary)] px-8 text-center focus-visible:outline-none"
    >
      <span className="ruka-pop flex size-[112px] items-center justify-center rounded-[32px] bg-[var(--color-surface-canvas)] shadow-[0_12px_32px_rgba(120,45,0,0.25)]">
        <RukaLogo size={76} title="" />
      </span>
      <span className="ruka-fade-up ruka-delay-1 text-[40px] font-bold leading-none tracking-tight text-[var(--color-text-primary)]">
        Ruka
      </span>
      <span className="ruka-fade-up ruka-delay-2 max-w-[260px] text-[15px] font-medium leading-[21px] text-[var(--color-text-primary)]/85">
        Convivir en armonía, desde el bolsillo.
      </span>
    </button>
  );
}
