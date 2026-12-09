import type { TaskItem } from "@/store/useRukaStore";

/** Tareas con las que parte la demo; el resto las agrega el hogar. */
export const SEED_TASK_COUNT = 6;

/** Cuentas del Índice de Armonía (una sola fórmula para Inicio, Armonía y Tarea cumplida). */
export function harmonyStats(
  tasks: TaskItem[],
  baseCompletedTasks: number,
  baseTotalTasks: number
) {
  const completedInSession = tasks.filter((t) => t.completed).length;
  const total = baseTotalTasks + Math.max(0, tasks.length - SEED_TASK_COUNT);
  const completed = Math.min(total, baseCompletedTasks + completedInSession);
  const pct = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;
  return { completed, total, pct };
}

/** Frase cercana según el índice. */
export function harmonyMood(pct: number): string {
  if (pct >= 90) return "El hogar está en su mejor momento";
  if (pct >= 75) return "Van muy bien esta semana";
  if (pct >= 50) return "Bien, pero quedan cositas";
  return "Hay que ponerse al día juntos";
}

const WEEKDAYS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

/**
 * Días desde hoy a partir del plazo escrito ("Hoy", "Mañana", "Este domingo"…).
 * Devuelve null si el plazo no dice un día reconocible.
 */
export function dueDayOffset(dueLabel: string, today = new Date()): number | null {
  const label = normalize(dueLabel.trim());
  if (label.startsWith("pasado manana")) return 2;
  if (label.startsWith("hoy")) return 0;
  if (label.startsWith("manana")) return 1;
  const todayIdx = today.getDay();
  for (let i = 0; i < WEEKDAYS.length; i++) {
    if (label.includes(normalize(WEEKDAYS[i]))) {
      return (i - todayIdx + 7) % 7;
    }
  }
  return null;
}

/** Fecha (sin hora) a n días de hoy. */
export function addDays(base: Date, days: number) {
  const d = new Date(base.getFullYear(), base.getMonth(), base.getDate());
  d.setDate(d.getDate() + days);
  return d;
}

export function weekdayShort(d: Date) {
  return ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"][d.getDay()];
}

export function weekdayLong(d: Date) {
  return WEEKDAYS[d.getDay()];
}

/** Hora del plazo si la trae ("antes de las 21:00" → "21:00"). */
export function dueTime(dueLabel: string): string | null {
  const m = dueLabel.match(/(\d{1,2}:\d{2})/);
  return m ? m[1] : null;
}

/** Colores fijos por persona (siempre el mismo para el mismo nombre). */
const PERSON_COLORS = [
  { bg: "#fdece2", fg: "#9a3f0c" },
  { bg: "#e0f2fe", fg: "#075985" },
  { bg: "#dcfce7", fg: "#166534" },
  { bg: "#f3e8ff", fg: "#6b21a8" },
  { bg: "#fef9c3", fg: "#854d0e" },
];

export function personColor(name: string) {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return PERSON_COLORS[hash % PERSON_COLORS.length];
}

export function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
}
