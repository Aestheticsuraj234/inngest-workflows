import { run } from "@openai/agents";
import { appPlanAgent } from "../../agents/appPlanAgent.js";
import { appPlanSchema } from "../../schema.js";
import { planStore } from "../../store.js";
import { inngest } from "../client.js";

export const generateAppPlan = inngest.createFunction(
  { id: "generate-app-plan" },
  { event: "app/generate.requested" },
  async ({ event, step }) => {
    const { idea, requestId } = event.data;

    try {
      const plan = await step.run("generate-plan-with-agent", async () => {
        const result = await run(appPlanAgent, idea);
        return appPlanSchema.parse(result.finalOutput);
      });

      planStore.set(requestId, { status: "completed", plan });

      return { requestId, plan };
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unknown generation error";
      planStore.set(requestId, { status: "failed", error: message });
      throw error;
    }
  },
);
