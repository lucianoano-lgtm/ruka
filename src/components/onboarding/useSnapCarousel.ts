"use client";

import { useCallback, useEffect, useRef, useState } from "react";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Carrusel horizontal con scroll-snap nativo (swipe con el dedo gratis).
 * Los hijos directos del contenedor son las diapositivas; se alinean al centro.
 * Devuelve el índice visible y `goTo` para botones, puntos y teclado.
 */
export function useSnapCarousel(count: number, initialIndex = 0) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(initialIndex);
  const frame = useRef<number | null>(null);

  const slideOffset = useCallback((i: number) => {
    const el = ref.current;
    const child = el?.children[i] as HTMLElement | undefined;
    if (!el || !child) return 0;
    return child.offsetLeft - (el.clientWidth - child.offsetWidth) / 2;
  }, []);

  const goTo = useCallback(
    (i: number, instant = false) => {
      const el = ref.current;
      if (!el) return;
      const target = Math.max(0, Math.min(count - 1, i));
      el.scrollTo({
        left: slideOffset(target),
        behavior: instant || prefersReducedMotion() ? "auto" : "smooth",
      });
      setIndex(target);
    },
    [count, slideOffset]
  );

  const onScroll = useCallback(() => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const el = ref.current;
      if (!el) return;
      const center = el.scrollLeft + el.clientWidth / 2;
      let nearest = 0;
      let best = Infinity;
      Array.from(el.children).forEach((node, i) => {
        const child = node as HTMLElement;
        const d = Math.abs(child.offsetLeft + child.offsetWidth / 2 - center);
        if (d < best) {
          best = d;
          nearest = i;
        }
      });
      setIndex(nearest);
    });
  }, []);

  // Posición inicial sin animación.
  useEffect(() => {
    goTo(initialIndex, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(
    () => () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    },
    []
  );

  return { ref, index, goTo, onScroll };
}
