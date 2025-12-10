const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(express.json());
app.use(cors());

const PORT = 4000;

/**
 * Basic simulation engine
 * Executes nodes in order: start → next → next → … until no outgoing edges
 */
function simulateWorkflow(workflow) {
  const { nodes, edges } = workflow;

  let log = [];
  let current = nodes.find((n) => n.type === "start");

  if (!current) {
    return { success: false, log: [" No start node found"] };
  }

  log.push(`▶ Starting at: ${current.data.label}`);

  let visited = new Set();
  while (current) {
    if (visited.has(current.id)) {
      log.push(` Loop detected at: ${current.data.label}`);
      break;
    }

    visited.add(current.id);

    // outgoing edges from current node
    const nextEdge = edges.find((e) => e.source === current.id);
    if (!nextEdge) {
      log.push(` Workflow ended at: ${current.data.label}`);
      break;
    }

    const nextNode = nodes.find((n) => n.id === nextEdge.target);

    if (!nextNode) break;

    log.push(`➡ Moving to: ${nextNode.data.label}`);

    current = nextNode;
  }

  return { success: true, log };
}

/**
 * API: /simulate
 * Returns simulation results
 */
app.post("/simulate", (req, res) => {
  try {
    const results = simulateWorkflow(req.body);
    res.json(results);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(` Custom Simulation Server running on http://localhost:${PORT}`);
});
