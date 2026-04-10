const { z } = require("zod");
const { publishError } = require("../kafka/producer.service");

const ErrorSchema = z.object({
  service:   z.string().min(1),
  message:   z.string().min(1),
  stack:     z.string().optional().default(""),
  timestamp: z.string().optional().default(() => new Date().toISOString()),
});

async function createError(req, res) {
  const parsed = ErrorSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }
  try {
    await publishError(parsed.data);
    return res.status(202).json({ success: true, message: "Error queued" });
  } catch (err) {
    return res.status(503).json({ error: err.message });
  }
}

async function health(req, res) {
  res.json({ status: "ok" });
}

module.exports = { createError, health };