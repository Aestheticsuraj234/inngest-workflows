import "dotenv/config";
import crypto from "node:crypto";
import express from "express";
import { serve } from "inngest/express";
import { inngest } from "./inngest/client.js";
import { functions } from "./inngest/index.js";
import { planStore } from "./store.js";

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/generate", async (req, res) => {
  const idea = req.body?.idea;

  if (typeof idea !== "string" || idea.trim().length === 0) {
    res.status(400).json({ error: "Request body must include a non-empty `idea` string." });
    return;
  }

  const requestId = crypto.randomUUID();
  planStore.set(requestId, { status: "pending" });

  await inngest.send({
    name: "app/generate.requested",
    data: { idea: idea.trim(), requestId },
  });

  res.status(202).json({ id: requestId, status: "pending" });
});

app.get("/api/plans/:id", (req, res) => {
  const record = planStore.get(req.params.id);

  if (!record) {
    res.status(404).json({ error: "Plan not found." });
    return;
  }

  res.json({ id: req.params.id, ...record });
});

app.use("/api/inngest", serve({ client: inngest, functions }));

app.listen(port, () => {
  console.log(`lovable-clone listening on http://localhost:${port}`);
  console.log(`Inngest endpoint: http://localhost:${port}/api/inngest`);
});
