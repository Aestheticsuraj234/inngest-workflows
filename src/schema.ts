import { z } from "zod";

export const appPlanSchema = z.object({
  projectName: z.string(),
  description: z.string(),
  stack: z.array(z.string()),
  files: z.array(
    z.object({
      path: z.string(),
      description: z.string(),
    }),
  ),
});

export type AppPlan = z.infer<typeof appPlanSchema>;
