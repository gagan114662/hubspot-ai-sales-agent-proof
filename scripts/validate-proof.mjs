import fs from "node:fs";

const workflow = JSON.parse(fs.readFileSync(new URL("../hubspot-ai-sales-agent.workflow.json", import.meta.url), "utf8"));
const nodeNames = new Set((workflow.nodes || []).map((node) => node.name));
const requiredNodes = ["Webhook - Landing Page Lead", "Normalize Nested Lead Payload", "IF Email Present", "Classify Intent And Draft Email With OpenAI Placeholder", "HubSpot Placeholder Write", "Reject Missing Email", "Return Audit Result", "Respond With Audit"];
const missingNodes = requiredNodes.filter((name) => !nodeNames.has(name));
const serialized = JSON.stringify(workflow).toLowerCase();
const requiredSignals = ["hubspot", "openai", "nested", "email", "intent", "audit", "reject"];
const missingSignals = requiredSignals.filter((signal) => !serialized.includes(signal));
const result = { status: missingNodes.length || missingSignals.length ? "FAIL" : "PASS", workflowName: workflow.name, nodeCount: workflow.nodes?.length || 0, missingNodes, missingSignals };
console.log(JSON.stringify(result, null, 2));
if (result.status !== "PASS") process.exit(1);
