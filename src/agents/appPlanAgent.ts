import { Agent } from "@openai/agents";
import { appPlanSchema } from "../schema.js";

export const appPlanAgent = new Agent({
  name: "App Plan Generator",
  instructions: `You are a product architect that turns natural-language app ideas into structured project plans.

Given an app idea, produce a concise plan — not source code. Include:
- A short, memorable projectName (kebab-case or PascalCase)
- A one-paragraph description of what the app does and who it is for
- A stack array of technologies, frameworks, and services to use
- A files array listing the key files/folders the project would need, each with path and a brief description of its purpose

Prefer modern, pragmatic stacks (e.g. Next.js, Supabase, Tailwind). Keep file lists focused on the most important 8–15 paths.`,
  outputType: appPlanSchema,
  model: "gpt-4.1-mini",
});
