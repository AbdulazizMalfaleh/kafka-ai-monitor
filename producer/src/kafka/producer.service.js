const { producer, connectProducer } = require("./client");

async function publishError(errorEvent) {
  await connectProducer();
  await producer.send({
    topic: "error-events",
    messages: [
      {
        key: errorEvent.service,
        value: JSON.stringify({
          ...errorEvent,
          publishedAt: new Date().toISOString(),
        }),
      },
    ],
  });
}

module.exports = { publishError };