interface RukaLogoProps {
  /** Alto del isotipo en px. */
  size?: number;
  /** Muestra «Ruka» al lado del isotipo. */
  withWordmark?: boolean;
  /** Color de la casita (por defecto, naranjo de marca). */
  color?: string;
  /** Color de la puerta (por defecto, el fondo de la app). */
  doorColor?: string;
  className?: string;
  /** Texto accesible; pásalo vacío si el logo es decorativo. */
  title?: string;
}

/** Trazo de la casita (ruka) en un viewBox de 48 × 48. */
export const RUKA_HOUSE_PATH =
  "M6 40V24.6c0-2.3 1-4.4 2.8-5.8L21 8.9a4.8 4.8 0 0 1 6 0l12.2 9.9c1.8 1.4 2.8 3.5 2.8 5.8V40a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3Z";
export const RUKA_DOOR_PATH = "M19 43V33a5 5 0 0 1 10 0v10Z";

export function RukaLogo({
  size = 40,
  withWordmark = false,
  color = "var(--color-brand-primary)",
  doorColor = "var(--color-surface-canvas)",
  className = "",
  title = "Ruka",
}: RukaLogoProps) {
  const decorative = title === "";
  return (
    <span
      className={`inline-flex items-center gap-2 ${className}`.trim()}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : title}
      aria-hidden={decorative ? true : undefined}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path d={RUKA_HOUSE_PATH} fill={color} />
        <path d={RUKA_DOOR_PATH} fill={doorColor} />
        <circle cx="24" cy="21" r="2.6" fill={doorColor} />
      </svg>
      {withWordmark && (
        <span
          aria-hidden="true"
          className="font-bold tracking-tight text-[var(--color-text-primary)]"
          style={{ fontSize: Math.round(size * 0.62), lineHeight: 1 }}
        >
          Ruka
        </span>
      )}
    </span>
  );
}
