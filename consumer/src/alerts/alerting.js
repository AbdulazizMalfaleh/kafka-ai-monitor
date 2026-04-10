async function sendAlert(errorEvent, analysis) {
  console.warn("\n HIGH SEVERITY ALERT!");
  console.warn(`   Service:    ${errorEvent.service}`);
  console.warn(`   Message:    ${errorEvent.message}`);
  console.warn(`   Root Cause: ${analysis.root_cause}`);
  console.warn(`   Fix:        ${analysis.suggested_fix}\n`);
}

module.exports = { sendAlert };