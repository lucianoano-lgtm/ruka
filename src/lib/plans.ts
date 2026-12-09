/**
 * Planes de Ruka: fuente única para nombre, capacidad, precio y beneficios.
 * Todas las pantallas que hablan de cupos o del plan deben leer de aquí.
 */

export type PlanId = "duo" | "hogar" | "residencia";

export interface RukaPlan {
  id: PlanId;
  /** Nombre corto, sin la palabra «Plan» (p. ej. «Dúo»). */
  shortName: string;
  /** Nombre completo (p. ej. «Plan Dúo»). */
  name: string;
  /** Integrantes máximos, contando a quien crea el hogar. */
  capacity: number;
  /** Precio mensual en CLP; 0 = gratis. Valores de prototipo. */
  monthlyPrice: number;
  /** Para quién es, en una frase. */
  idealFor: string;
  benefits: string[];
  recommended?: boolean;
}

export const PLANS: RukaPlan[] = [
  {
    id: "duo",
    shortName: "Dúo",
    name: "Plan Dúo",
    capacity: 2,
    monthlyPrice: 0,
    idealFor: "Para parejas o dos roomies.",
    benefits: [
      "Tareas y turnos compartidos",
      "Gastos divididos entre dos",
      "Lista de despensa en común",
    ],
  },
  {
    id: "hogar",
    shortName: "Hogar",
    name: "Plan Hogar",
    capacity: 5,
    monthlyPrice: 3990,
    idealFor: "Para la mayoría de los deptos y casas compartidas.",
    benefits: [
      "Todo lo del Plan Dúo",
      "Reparto flexible de gastos",
      "Historial ilimitado",
    ],
    recommended: true,
  },
  {
    id: "residencia",
    shortName: "Residencia",
    name: "Plan Residencia",
    capacity: 12,
    monthlyPrice: 7990,
    idealFor: "Para casas grandes o residencias estudiantiles.",
    benefits: [
      "Todo lo del Plan Hogar",
      "Turnos rotativos por grupos",
      "Varias despensas en un hogar",
    ],
  },
];

export const DEFAULT_PLAN_ID: PlanId = "hogar";

export function getPlan(id: PlanId | string | undefined): RukaPlan {
  return PLANS.find((p) => p.id === id) ?? PLANS.find((p) => p.id === DEFAULT_PLAN_ID)!;
}

/** «Gratis» o «$3.990 al mes». */
export function formatPlanPrice(plan: RukaPlan): string {
  if (plan.monthlyPrice === 0) return "Gratis";
  return `$${plan.monthlyPrice.toLocaleString("es-CL")} al mes`;
}

/** Cupos libres (nunca negativo). */
export function freeSlots(plan: RukaPlan, occupied: number): number {
  return Math.max(0, plan.capacity - occupied);
}

/** «1 cupo libre», «3 cupos libres», «sin cupos libres». */
export function formatFreeSlots(count: number): string {
  if (count === 0) return "sin cupos libres";
  return count === 1 ? "1 cupo libre" : `${count} cupos libres`;
}

/** Pasos del flujo «crear hogar» (registro → plan → invitar). */
export const CREATE_HOUSEHOLD_STEPS = 3;

interface MemberLike {
  id: string;
  isCurrentUser?: boolean;
}

/**
 * Reparte a los integrantes entre los que caben en el plan y los que quedan
 * esperando cupo. Quien usa la app va siempre primero.
 * Mientras los roomies de la demo no aceptan la invitación (`roomiesJoined`),
 * en el hogar solo estás tú.
 */
export function splitMembersByPlan<T extends MemberLike>(
  plan: RukaPlan,
  members: T[],
  roomiesJoined: boolean
): { inside: T[]; waiting: T[]; pending: T[] } {
  const me = members.filter((m) => m.isCurrentUser);
  const others = members.filter((m) => !m.isCurrentUser);
  if (!roomiesJoined) return { inside: me, waiting: [], pending: others };
  const ordered = [...me, ...others];
  return {
    inside: ordered.slice(0, plan.capacity),
    waiting: ordered.slice(plan.capacity),
    pending: [],
  };
}
