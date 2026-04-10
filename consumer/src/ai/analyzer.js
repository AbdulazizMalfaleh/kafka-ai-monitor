const fetch = require("node-fetch");

async function analyzeError({ service, message, stack }) {
  const msg = message.toLowerCase();

  let severity = "low";
  if (msg.includes("timeout") || msg.includes("null") || msg.includes("exception") || msg.includes("expired")) {
    severity = "medium";
  }
  if (msg.includes("crash") || msg.includes("memory") || msg.includes("fatal") ||
      msg.includes("connection refused") || msg.includes("out of memory") || msg.includes("critical")) {
    severity = "high";
  }

  const causes = {
    high: `A critical failure occurred in ${service} causing a severe system impact.`,
    medium: `${service} encountered a recoverable error that needs attention.`,
    low: `${service} logged a minor issue that may not affect functionality.`,
  };

  const fixes = {
    high: `Immediately restart ${service}, check memory/CPU usage, review recent deployments and rollback if needed.`,
    medium: `Review ${service} logs, check dependencies and connections, add retry logic if missing.`,
    low: `Monitor ${service} for recurrence, review code path around the error, add better error handling.`,
  };

  return {
    root_cause: causes[severity],
    suggested_fix: fixes[severity],
    severity,
  };
}

module.exports = { analyzeError };