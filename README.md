# ErrorLens — Kafka AI Error Monitoring System

A production-grade, real-time error monitoring system built with Apache Kafka, Node.js, PostgreSQL, and Claude AI. Every error that hits your services gets automatically captured, stored, AI-analyzed, and displayed on a live dashboard.

---

## Architecture

```
Your Services
     |
     v
POST /error (Producer API :3001)
     |
     v
Apache Kafka (error-events topic)
     |
     v
Kafka Consumer
     |-- PostgreSQL (store raw error)
     |-- Claude AI (analyze error)
     |         |-- root cause + fix + severity
     |-- Alert System (if HIGH severity)
               |
               v
     Dashboard (index.html :3002)
```

---

## Features

- Real-time ingestion — POST errors from any service via REST API
- Kafka-powered — decoupled, scalable message streaming
- AI Analysis — Claude AI automatically diagnoses every error
- PostgreSQL storage — full error history with AI insights
- Smart alerting — instant alerts for HIGH severity errors
- Live dashboard — auto-refreshing UI with severity filtering
- Consumer groups — scalable, fault-tolerant message processing

---

## Tech Stack

| Layer            | Technology                  |
|------------------|-----------------------------|
| Message Broker   | Apache Kafka + Zookeeper    |
| Producer API     | Node.js + Express           |
| Consumer         | Node.js + KafkaJS           |
| AI Engine        | Anthropic Claude API        |
| Database         | PostgreSQL                  |
| Dashboard        | Vanilla JS + HTML           |
| Infrastructure   | Docker + Docker Compose     |

---

## Project Structure

```
kafka-ai-monitor/
├── docker-compose.yml
├── postgres/
│   └── init.sql
├── producer/
│   └── src/
│       ├── index.js
│       ├── kafka/
│       │   ├── client.js
│       │   └── producer.service.js
│       ├── controllers/
│       │   └── error.controller.js
│       └── routes/
│           └── index.js
├── consumer/
│   └── src/
│       ├── index.js
│       ├── kafka/
│       │   └── consumer.service.js
│       ├── db/
│       │   └── client.js
│       ├── ai/
│       │   └── analyzer.js
│       └── alerts/
│           └── alerting.js
└── dashboard/
    └── index.html
```

---

## Quick Start

### Prerequisites

- Docker Desktop — https://www.docker.com/products/docker-desktop
- Node.js 18+ — https://nodejs.org
- Git — https://git-scm.com
- Anthropic API Key — https://console.anthropic.com

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/kafka-ai-monitor.git
cd kafka-ai-monitor
```

### 2. Start infrastructure

```bash
docker compose up -d
```

Starts Kafka, Zookeeper, PostgreSQL, and creates the error-events topic automatically.

### 3. Start the Producer API

```bash
cd producer
npm install
node src/index.js
```

### 4. Start the Consumer

```bash
cd consumer
npm install

# Windows
set ANTHROPIC_API_KEY=your-api-key-here

# Mac / Linux
export ANTHROPIC_API_KEY=your-api-key-here

node src/index.js
```

### 5. Open the Dashboard

Open dashboard/index.html in your browser.

---

## API Usage

### Send an error event

```bash
curl -X POST http://localhost:3001/error \
  -H "Content-Type: application/json" \
  -d '{
    "service": "payment-service",
    "message": "Database connection timeout",
    "stack": "at db.connect line 89",
    "timestamp": "2026-04-06T00:00:00Z"
  }'
```

Response:

```json
{
  "success": true,
  "message": "Error queued"
}
```

### Get all errors with AI analysis

```bash
curl http://localhost:3002/api/errors
```

---

## AI Severity Levels

| Severity | Triggers                                      |
|----------|-----------------------------------------------|
| HIGH     | crash, memory, fatal, connection refused      |
| MEDIUM   | timeout, null, exception, expired             |
| LOW      | warnings, minor issues                        |

---

## Dashboard

The dashboard auto-refreshes every 5 seconds and shows:

- Total error count
- Breakdown by severity (HIGH / MEDIUM / LOW)
- Per-error AI root cause and suggested fix
- Service name and timestamp
- Filter by severity

---

## Configuration

| Variable             | Default        | Description        |
|----------------------|----------------|--------------------|
| ANTHROPIC_API_KEY    | —              | Claude AI API key  |
| KAFKA_BROKERS        | localhost:9092 | Kafka broker       |
| POSTGRES_USER        | monitor        | DB username        |
| POSTGRES_PASSWORD    | monitor123     | DB password        |
| POSTGRES_DB          | errordb        | DB name            |

---

## Database Schema

```sql
-- Raw error events
error_events (id, service, message, stack, occurred_at, created_at)

-- AI analysis results
ai_analyses (id, error_id, root_cause, suggested_fix, severity, analyzed_at)
```

---

## Testing

Send test errors with different severities:

```bash
# HIGH severity
curl -X POST http://localhost:3001/error -H "Content-Type: application/json" \
  -d '{"service":"payment-service","message":"Out of memory fatal crash","stack":"at heap line 1"}'

# MEDIUM severity
curl -X POST http://localhost:3001/error -H "Content-Type: application/json" \
  -d '{"service":"auth-service","message":"JWT token expired","stack":"at verify line 12"}'

# LOW severity
curl -X POST http://localhost:3001/error -H "Content-Type: application/json" \
  -d '{"service":"user-service","message":"minor warning log","stack":"at logger line 5"}'
```

---

## Production Improvements

- Add Kafka schema registry for message validation
- Implement dead letter queue for failed messages
- Add deduplication to avoid duplicate error processing
- Set up Telegram or Slack alerting for HIGH severity
- Add retry mechanisms with exponential backoff
- Containerize producer and consumer services
- Add authentication to the dashboard
- Set up Grafana for metrics visualization

---

## Author

Built step by step as a learning project covering event-driven architecture, message streaming with Kafka, AI-powered automation, and full-stack system design.

---

## License

MIT License — free to use and modify.
