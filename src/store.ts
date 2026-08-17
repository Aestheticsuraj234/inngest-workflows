import type { AppPlan } from "./schema.js";

export type PlanRecord =
  | { status: "pending" }
  | { status: "completed"; plan: AppPlan }
  | { status: "failed"; error: string };

export const planStore = new Map<string, PlanRecord>();
