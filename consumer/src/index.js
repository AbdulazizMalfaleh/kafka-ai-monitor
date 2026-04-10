const http = require("http");
const { startConsumer } = require("./kafka/consumer.service");
const { pool, getAllErrors } = require("./db/client");

// Simple API for dashboard
const server = http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/api/errors" && req.method === "GET") {
    try {
      const errors = await getAllErrors();
      res.writeHead(200);
      res.end(JSON.stringify({ data: errors, count: errors.length }));
    } catch (err) {
      res.writeHead(500);
      res.end(JSON.stringify({ error: err.message }));
    }
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: "Not found" }));
  }
});

server.listen(3002, () => console.log("📊 Consumer API on http://localhost:3002"));

(async () => {
  console.log(" Starting consumer...");
  await startConsumer();
  console.log(" Consumer running!");
})();