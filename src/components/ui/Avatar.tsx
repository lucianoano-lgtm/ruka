import { initials, personColor } from "@/lib/tareas";

interface AvatarProps {
  name: string;
  size?: number;
  className?: string;
  /** Si es la persona que usa la app, se marca con un anillo. */
  isMe?: boolean;
}

export function Avatar({ name, size = 32, className = "", isMe = false }: AvatarProps) {
  const color = personColor(name);
  return (
    <span
      aria-hidden
      className={`inline-flex shrink-0 select-none items-center justify-center rounded-full font-semibold ${
        isMe ? "ring-2 ring-[var(--color-brand-primary)] ring-offset-1 ring-offset-[var(--color-surface-card)]" : ""
      } ${className}`.trim()}
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * 0.4),
        background: color.bg,
        color: color.fg,
      }}
    >
      {initials(name)}
    </span>
  );
}
