"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type PantryCategory = "Refrigerador" | "Limpieza" | "Despensa Seca";

export interface TaskItem {
  id: string;
  title: string;
  assignee: string;
  dueLabel: string;
  tag: string;
  completed: boolean;
}

export interface ExpenseItem {
  id: string;
  title: string;
  category: string;
  amount: number;
  paidBy: string;
  sofiaPct: number;
  carlosPct: number;
  status: "publicado" | "borrador";
}

export interface PantryItem {
  id: string;
  name: string;
  quantity: number;
  unitLabel: string;
  location: string;
  category: PantryCategory;
}

export interface ShoppingItem {
  id: string;
  name: string;
  quantityToBuy: number;
  category: PantryCategory;
  pantryItemId?: string;
}

export interface MemberItem {
  id: string;
  name: string;
  email: string;
  role: "Administrador" | "Miembro";
  isCurrentUser?: boolean;
}

export interface RukaState {
  // Acceso & Hogar
  householdName: string;
  inviteCode: string;
  selectedPlan: "duo" | "hogar" | "residencia";
  isLoggedIn: boolean;
  hasCreatedProfile: boolean;
  members: MemberItem[];
  /** Ya vio el recorrido explicativo (onboarding) al menos una vez. */
  hasSeenOnboarding: boolean;
  /** Los roomies de la demo ya aceptaron la invitación (se marca en «Tu hogar está listo»). */
  roomiesJoined: boolean;

  // Inicio (Tareas & Armonía)
  tasks: TaskItem[];
  baseCompletedTasks: number;
  baseTotalTasks: number;
  lastCompletedTaskId: string | null;

  // Gastos
  expenses: ExpenseItem[];
  pendingDebtAmount: number;
  debtStatus: "pendiente" | "comprobante_enviado" | "confirmado";
  attachedReceiptName: string | null;
  draftSplitSofiaPct: number;

  // Despensa
  pantryItems: PantryItem[];
  shoppingList: ShoppingItem[];
  lastRemovedPantryItem: PantryItem | null;
  lastPurchasedInfo: {
    itemName: string;
    units: number;
    pantryItemId?: string;
    category: PantryCategory;
  } | null;

  // Ajustes
  profile: {
    name: string;
    email: string;
    bank: string;
    accountType: string;
    rut: string;
    accountNumber: string;
  };
  defaultSplitRule: "equitativa" | "personalizada";
  notifications: {
    pagos: boolean;
    turnos: boolean;
    compras: boolean;
    novedades: boolean;
  };
  biometricEnabled: boolean;

  // Toast global
  toast: {
    message: string;
    undoLabel?: string;
    onUndoType?: "task" | "purchase";
  } | null;
  showToast: (message: string, undoLabel?: string, onUndoType?: "task" | "purchase") => void;
  clearToast: () => void;

  // Actions
  setPlan: (plan: "duo" | "hogar" | "residencia") => void;
  setLoggedIn: (val: boolean) => void;
  setHasSeenOnboarding: (val: boolean) => void;
  setRoomiesJoined: (val: boolean) => void;
  createUserProfile: (name: string, email: string, householdName?: string) => void;
  switchActiveMember: (id: string) => void;
  toggleTaskComplete: (id: string) => void;
  addTask: (title: string, assignee: string, dueLabel: string) => void;

  setDraftSplit: (sofiaPct: number) => void;
  publishExpense: (
    title: string,
    amount: number,
    category: string,
    asDraft?: boolean,
    paidBy?: string
  ) => void;
  publishDraftExpense: (id: string) => void;
  attachReceipt: (fileName: string) => void;
  submitReceipt: () => void;
  confirmPaymentReceived: () => void;
  /** Demo: la otra persona del hogar sube su comprobante de pago. */
  simulateRoommateReceipt: () => void;

  incrementPantry: (id: string) => void;
  decrementPantry: (id: string) => void;
  addPantryItem: (item: Omit<PantryItem, "id">) => void;
  deletePantryItem: (id: string) => void;
  addToShoppingList: (name: string, quantityToBuy: number, category: PantryCategory) => boolean;
  confirmShoppingPurchase: (shoppingId: string, unitsBought: number) => void;
  undoLastPurchase: () => void;

  updateProfile: (profile: Partial<RukaState["profile"]>) => void;
  updateMemberRole: (id: string, role: "Administrador" | "Miembro") => void;
  setDefaultSplitRule: (rule: "equitativa" | "personalizada") => void;
  toggleNotification: (key: keyof RukaState["notifications"]) => void;
  setBiometricEnabled: (val: boolean) => void;
  resetDemo: () => void;
}

const initialData = {
  householdName: "Depto 402",
  inviteCode: "RUKA-402-HGR",
  selectedPlan: "hogar" as const,
  isLoggedIn: false,
  hasCreatedProfile: false,
  hasSeenOnboarding: false,
  roomiesJoined: false,
  members: [
    {
      id: "m1",
      name: "Sofía Martínez",
      email: "sofia@ruka.cl",
      role: "Administrador" as const,
      isCurrentUser: true,
    },
    {
      id: "m2",
      name: "Carlos",
      email: "carlos@ruka.cl",
      role: "Miembro" as const,
    },
  ],
  tasks: [
    {
      id: "t1",
      title: "Limpieza de cocina profunda",
      assignee: "Carlos",
      dueLabel: "Hoy",
      tag: "Turno rotativo",
      completed: false,
    },
    {
      id: "t2",
      title: "Comprar papel higiénico y bolsas",
      assignee: "Sofía",
      dueLabel: "Mañana",
      tag: "Fondo común",
      completed: false,
    },
    {
      id: "t3",
      title: "Sacar reciclaje y basura",
      assignee: "Carlos",
      dueLabel: "Hoy, antes de las 21:00",
      tag: "Turno rotativo",
      completed: false,
    },
    {
      id: "t4",
      title: "Regar las plantas del balcón",
      assignee: "Sofía",
      dueLabel: "Pasado mañana",
      tag: "Rotación semanal",
      completed: false,
    },
    {
      id: "t5",
      title: "Limpiar el baño",
      assignee: "Sofía",
      dueLabel: "Este sábado",
      tag: "Turno rotativo",
      completed: false,
    },
    {
      id: "t6",
      title: "Aspirar el living",
      assignee: "Carlos",
      dueLabel: "Este domingo",
      tag: "Rotación semanal",
      completed: false,
    },
  ],
  // Historial de la semana: 18 de 24 cumplidas antes de las 6 tareas pendientes de la demo.
  baseCompletedTasks: 18,
  baseTotalTasks: 24,
  lastCompletedTaskId: null as string | null,

  expenses: [
    {
      id: "e1",
      title: "Supermercado Lider - Compra del mes",
      category: "Supermercado",
      amount: 45000,
      paidBy: "Sofía",
      sofiaPct: 50,
      carlosPct: 50,
      status: "publicado" as const,
    },
    {
      id: "e2",
      title: "Luz y Electricidad",
      category: "Servicios",
      amount: 38000,
      paidBy: "Sofía",
      sofiaPct: 50,
      carlosPct: 50,
      status: "publicado" as const,
    },
    {
      id: "e3",
      title: "Internet Fibra Óptica",
      category: "Servicios",
      amount: 32000,
      paidBy: "Sofía",
      sofiaPct: 50,
      carlosPct: 50,
      status: "publicado" as const,
    },
  ],
  pendingDebtAmount: 57500,
  debtStatus: "pendiente" as const,
  attachedReceiptName: null as string | null,
  draftSplitSofiaPct: 50,

  pantryItems: [
    {
      id: "p1",
      name: "Leche Entera 1L",
      quantity: 1,
      unitLabel: "ud",
      location: "Refri Central",
      category: "Refrigerador" as PantryCategory,
    },
    {
      id: "p2",
      name: "Huevos de Campo",
      quantity: 2,
      unitLabel: "packs",
      location: "Bandeja sup.",
      category: "Refrigerador" as PantryCategory,
    },
    {
      id: "p3",
      name: "Queso Laminado Gouda",
      quantity: 1,
      unitLabel: "envase",
      location: "Refri Central",
      category: "Refrigerador" as PantryCategory,
    },
    {
      id: "p4",
      name: "Detergente Líquido 1L",
      quantity: 2,
      unitLabel: "botellas",
      location: "Logia",
      category: "Limpieza" as PantryCategory,
    },
    {
      id: "p5",
      name: "Arroz 1 kg",
      quantity: 3,
      unitLabel: "bolsas",
      location: "Repisa 2",
      category: "Despensa Seca" as PantryCategory,
    },
  ],
  shoppingList: [
    {
      id: "s1",
      name: "Mantequilla 250g",
      quantityToBuy: 1,
      category: "Refrigerador" as PantryCategory,
    },
    {
      id: "s2",
      name: "Papel higiénico",
      quantityToBuy: 1,
      category: "Limpieza" as PantryCategory,
    },
    {
      id: "s3",
      name: "Bolsas de basura",
      quantityToBuy: 1,
      category: "Limpieza" as PantryCategory,
    },
  ],
  lastRemovedPantryItem: null as PantryItem | null,
  lastPurchasedInfo: null as RukaState["lastPurchasedInfo"],

  profile: {
    name: "Sofía Martínez",
    email: "sofia@ruka.cl",
    bank: "BancoEstado",
    accountType: "Cuenta RUT",
    rut: "18.456.789-0",
    accountNumber: "18456789",
  },
  defaultSplitRule: "equitativa" as const,
  notifications: {
    pagos: true,
    turnos: true,
    compras: true,
    novedades: false,
  },
  biometricEnabled: true,
  toast: null as RukaState["toast"],
};

export const useRukaStore = create<RukaState>()(
  persist(
    (set, get) => ({
      ...initialData,

      showToast: (message, undoLabel, onUndoType) =>
        set({ toast: { message, undoLabel, onUndoType } }),
      clearToast: () => set({ toast: null }),

      setPlan: (plan) => set({ selectedPlan: plan }),
      setLoggedIn: (val) => set({ isLoggedIn: val }),
      setHasSeenOnboarding: (val) => set({ hasSeenOnboarding: val }),
      setRoomiesJoined: (val) => set({ roomiesJoined: val }),

      switchActiveMember: (id) =>
        set((state) => {
          const target = state.members.find((m) => m.id === id);
          if (!target) return state;
          return {
            members: state.members.map((m) => ({
              ...m,
              isCurrentUser: m.id === id,
            })),
            profile: {
              ...state.profile,
              name: target.name,
              email: target.email,
            },
          };
        }),

      createUserProfile: (name, email, household) =>
        set((state) => {
          const cleanName = name.trim() || "Mi Perfil";
          const cleanEmail = email.trim() || "usuario@ruka.cl";
          const firstName = cleanName.split(/\s+/)[0];
          const nextHousehold = household?.trim() || state.householdName;

          const roomies: MemberItem[] = [
            {
              id: "m1",
              name: "Sofía Martínez",
              email: "sofia@ruka.cl",
              role: "Miembro",
            },
            {
              id: "m2",
              name: "Carlos",
              email: "carlos@ruka.cl",
              role: "Miembro",
            },
          ];

          return {
            householdName: nextHousehold,
            isLoggedIn: true,
            hasCreatedProfile: true,
            profile: {
              ...state.profile,
              name: cleanName,
              email: cleanEmail,
              // Cada persona carga sus propios datos bancarios en Ajustes.
              bank: "",
              accountType: "",
              rut: "",
              accountNumber: "",
            },
            members: [
              {
                id: "m-user",
                name: cleanName,
                email: cleanEmail,
                role: "Administrador",
                isCurrentUser: true,
              },
              ...roomies,
            ],
            tasks: state.tasks.map((t) =>
              t.assignee === "Sofía" ? { ...t, assignee: firstName } : t
            ),
            expenses: state.expenses.map((e) =>
              e.paidBy === "Sofía" ? { ...e, paidBy: firstName } : e
            ),
          };
        }),

      toggleTaskComplete: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
          ),
          lastCompletedTaskId: id,
        })),

      addTask: (title, assignee, dueLabel) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              id: `t-${Date.now()}`,
              title,
              assignee,
              dueLabel,
              tag: "Rotación semanal",
              completed: false,
            },
          ],
        })),

      setDraftSplit: (sofiaPct) => set({ draftSplitSofiaPct: sofiaPct }),

      publishExpense: (title, amount, category, asDraft = false, paidBy) =>
        set((state) => {
          const sofiaPct = state.draftSplitSofiaPct;
          const carlosPct = 100 - sofiaPct;
          const payer = paidBy ?? getCurrentUserFirstName(state.profile.name);
          // Lo que la otra parte le debe a quien pagó (sofiaPct = parte de quien pagó).
          const delta = balanceDelta(state, payer, Math.round((amount * carlosPct) / 100));
          const nextPending = state.pendingDebtAmount + delta;
          return {
            expenses: [
              {
                id: `e-${Date.now()}`,
                title,
                category,
                amount,
                paidBy: payer,
                sofiaPct,
                carlosPct,
                status: asDraft ? "borrador" : "publicado",
              },
              ...state.expenses,
            ],
            ...(asDraft ? {} : settleState(nextPending)),
          };
        }),

      publishDraftExpense: (id) =>
        set((state) => {
          const target = state.expenses.find((e) => e.id === id);
          if (!target || target.status === "publicado") return state;
          const otherShare = Math.round((target.amount * target.carlosPct) / 100);
          return {
            expenses: state.expenses.map((e) =>
              e.id === id ? { ...e, status: "publicado" } : e
            ),
            ...settleState(state.pendingDebtAmount + balanceDelta(state, target.paidBy, otherShare)),
          };
        }),

      attachReceipt: (fileName) => set({ attachedReceiptName: fileName }),

      submitReceipt: () => set({ debtStatus: "comprobante_enviado" }),

      confirmPaymentReceived: () =>
        set({
          debtStatus: "confirmado",
          pendingDebtAmount: 0,
          attachedReceiptName: null,
        }),

      simulateRoommateReceipt: () =>
        set({
          attachedReceiptName: "transferencia_carlos.pdf",
          debtStatus: "comprobante_enviado",
        }),

      incrementPantry: (id) =>
        set((state) => ({
          pantryItems: state.pantryItems.map((item) =>
            item.id === id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        })),

      decrementPantry: (id) =>
        set((state) => {
          let addedShopping: ShoppingItem | null = null;
          const updatedPantry = state.pantryItems.map((item) => {
            if (item.id !== id) return item;
            const nextQty = Math.max(0, item.quantity - 1);
            if (nextQty === 0) {
              const exists = state.shoppingList.some(
                (s) =>
                  s.pantryItemId === item.id ||
                  s.name.toLowerCase() === item.name.toLowerCase()
              );
              if (!exists) {
                addedShopping = {
                  id: `s-${Date.now()}`,
                  name: item.name,
                  quantityToBuy: 1,
                  category: item.category,
                  pantryItemId: item.id,
                };
              }
            }
            return { ...item, quantity: nextQty };
          });

          return {
            pantryItems: updatedPantry,
            shoppingList: addedShopping
              ? [addedShopping, ...state.shoppingList]
              : state.shoppingList,
          };
        }),

      addPantryItem: (item) =>
        set((state) => {
          const newId = `p-${Date.now()}`;
          const newItem: PantryItem = { ...item, id: newId };
          let nextShopping = state.shoppingList;
          if (item.quantity === 0) {
            const exists = state.shoppingList.some(
              (s) => s.name.toLowerCase() === item.name.toLowerCase()
            );
            if (!exists) {
              nextShopping = [
                {
                  id: `s-${Date.now()}`,
                  name: item.name,
                  quantityToBuy: 1,
                  category: item.category,
                  pantryItemId: newId,
                },
                ...state.shoppingList,
              ];
            }
          }
          return {
            pantryItems: [newItem, ...state.pantryItems],
            shoppingList: nextShopping,
          };
        }),

      deletePantryItem: (id) =>
        set((state) => ({
          lastRemovedPantryItem:
            state.pantryItems.find((i) => i.id === id) ?? null,
          pantryItems: state.pantryItems.filter((i) => i.id !== id),
        })),

      addToShoppingList: (name, quantityToBuy, category) => {
        const state = get();
        const exists = state.shoppingList.some(
          (s) => s.name.trim().toLowerCase() === name.trim().toLowerCase()
        );
        if (exists) return false;
        set({
          shoppingList: [
            {
              id: `s-${Date.now()}`,
              name: name.trim(),
              quantityToBuy,
              category,
            },
            ...state.shoppingList,
          ],
        });
        return true;
      },

      confirmShoppingPurchase: (shoppingId, unitsBought) =>
        set((state) => {
          const target = state.shoppingList.find((s) => s.id === shoppingId);
          if (!target) return state;

          const existingPantry = state.pantryItems.find(
            (p) =>
              p.id === target.pantryItemId ||
              p.name.toLowerCase() === target.name.toLowerCase()
          );

          const updatedPantry = existingPantry
            ? state.pantryItems.map((p) =>
                p.id === existingPantry.id
                  ? { ...p, quantity: p.quantity + unitsBought }
                  : p
              )
            : [
                {
                  id: `p-${Date.now()}`,
                  name: target.name,
                  quantity: unitsBought,
                  unitLabel: unitsBought === 1 ? "ud" : "uds",
                  location: "Despensa",
                  category: target.category,
                },
                ...state.pantryItems,
              ];

          return {
            shoppingList: state.shoppingList.filter((s) => s.id !== shoppingId),
            pantryItems: updatedPantry,
            lastPurchasedInfo: {
              itemName: target.name,
              units: unitsBought,
              pantryItemId: existingPantry?.id,
              category: target.category,
            },
          };
        }),

      undoLastPurchase: () =>
        set((state) => {
          if (!state.lastPurchasedInfo) return state;
          const { itemName, units, pantryItemId, category } =
            state.lastPurchasedInfo;
          return {
            shoppingList: [
              {
                id: `s-${Date.now()}`,
                name: itemName,
                quantityToBuy: 1,
                category,
                pantryItemId,
              },
              ...state.shoppingList,
            ],
            pantryItems: state.pantryItems.map((p) =>
              p.name.toLowerCase() === itemName.toLowerCase()
                ? { ...p, quantity: Math.max(0, p.quantity - units) }
                : p
            ),
            lastPurchasedInfo: null,
          };
        }),

      updateProfile: (partial) =>
        set((state) => ({
          profile: { ...state.profile, ...partial },
        })),

      updateMemberRole: (id, role) =>
        set((state) => ({
          members: state.members.map((m) =>
            m.id === id ? { ...m, role } : m
          ),
        })),

      setDefaultSplitRule: (rule) => set({ defaultSplitRule: rule }),

      toggleNotification: (key) =>
        set((state) => ({
          notifications: {
            ...state.notifications,
            [key]: !state.notifications[key],
          },
        })),

      setBiometricEnabled: (val) => set({ biometricEnabled: val }),

      resetDemo: () => set({ ...initialData }),
    }),
    {
      name: "ruka-prototype-storage-v1",
    }
  )
);

export function getCurrentUserFirstName(fullName: string): string {
  const first = fullName.trim().split(/\s+/)[0];
  return first || "Tú";
}

export function formatCLP(amount: number): string {
  return `$${amount.toLocaleString("es-CL")} CLP`;
}

/**
 * Cuánto cambia el saldo con la contraparte cuando se publica un gasto.
 * pendingDebtAmount > 0: la contraparte te debe a ti. < 0: tú le debes.
 */
function balanceDelta(state: RukaState, payer: string, otherShare: number): number {
  const me = getCurrentUserFirstName(state.profile.name);
  return payer === me ? otherShare : -otherShare;
}

/** Estado de la deuda derivado del saldo, para no quedar «al día» con monto pendiente. */
function settleState(pending: number): Pick<RukaState, "pendingDebtAmount" | "debtStatus"> {
  return {
    pendingDebtAmount: pending,
    debtStatus: pending === 0 ? "confirmado" : "pendiente",
  };
}

/** La persona que usa la app. */
export function currentMember(state: Pick<RukaState, "members" | "profile">): MemberItem {
  return (
    state.members.find((m) => m.isCurrentUser) ?? {
      id: "m-user",
      name: state.profile.name,
      email: state.profile.email,
      role: "Administrador",
      isCurrentUser: true,
    }
  );
}

/** Con quién se lleva la cuenta de gastos en la demo (Carlos, o el primer roomie). */
export function counterpart(state: Pick<RukaState, "members" | "profile">): MemberItem {
  const others = state.members.filter((m) => !m.isCurrentUser);
  return (
    others.find((m) => m.name === "Carlos") ??
    others[0] ?? { id: "m2", name: "Carlos", email: "carlos@ruka.cl", role: "Miembro" }
  );
}

/** Datos bancarios de la contraparte (ficticios, para el prototipo). */
export const COUNTERPART_BANK = {
  bank: "Banco de Chile",
  accountType: "Cuenta Vista",
  rut: "19.234.567-8",
  accountNumber: "00-123-45678-09",
};

export type Saldo = {
  /** "teDeben": la contraparte te debe. "debes": tú le debes. */
  direction: "teDeben" | "debes" | "alDia";
  amount: number;
  other: string;
  inReview: boolean;
};

export function saldo(
  state: Pick<RukaState, "members" | "profile" | "pendingDebtAmount" | "debtStatus">
): Saldo {
  const other = getCurrentUserFirstName(counterpart(state).name);
  const p = state.pendingDebtAmount;
  return {
    direction: p > 0 ? "teDeben" : p < 0 ? "debes" : "alDia",
    amount: Math.abs(p),
    other,
    inReview: p !== 0 && state.debtStatus === "comprobante_enviado",
  };
}
