const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "error-producer",
  brokers: ["localhost:9092"],
});

const producer = kafka.producer();
let connected = false;

async function connectProducer() {
  if (connected) return;
  await producer.connect();
  connected = true;
  console.log("✅ Kafka producer connected");
}

async function disconnectProducer() {
  await producer.disconnect();
  connected = false;
}

module.exports = { producer, connectProducer, disconnectProducer };