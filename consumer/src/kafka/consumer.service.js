const { Kafka } = require("kafkajs");
const { saveErrorEvent, saveAnalysis } = require("../db/client");
const { analyzeError } = require("../ai/analyzer");
const { sendAlert } = require("../alerts/alerting");

const kafka = new Kafka({
  clientId: "error-consumer",
  brokers: ["localhost:9092"],
});

const consumer = kafka.consumer({ groupId: "error-consumer-group" });

async function startConsumer() {
  await consumer.connect();
  console.log(" Kafka consumer connected");

  await consumer.subscribe({ topic: "error-events", fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const raw = message.value?.toString();
      if (!raw) return;

      let errorEvent;
      try {
        errorEvent = JSON.parse(raw);
      } catch {
        console.error(" Invalid JSON:", raw);
        return;
      }

      console.log(`\n📥 [${errorEvent.service}]: ${errorEvent.message}`);

      // 1. Save to DB
      const errorId = await saveErrorEvent(errorEvent);
      console.log(`    Saved id=${errorId}`);

      // 2. AI Analysis
      let analysis;
      try {
        analysis = await analyzeError(errorEvent);
        console.log(`    Severity: ${analysis.severity}`);
      } catch (err) {
        analysis = { root_cause: "AI failed", suggested_fix: err.message, severity: "medium" };
      }

      // 3. Save analysis
      await saveAnalysis(errorId, analysis);

      // 4. Alert if high
      if (analysis.severity === "high") {
        sendAlert(errorEvent, analysis).catch(() => {});
      }
    },
  });
}

module.exports = { startConsumer };