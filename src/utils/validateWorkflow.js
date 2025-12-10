// src/utils/validateWorkflow.js

/**
 * validateWorkflow(nodes, edges)
 * Returns an array of issues:
 * [{ id: string, severity: "error"|"warn"|"info", message: string, nodeIds: [id,...] }]
 */

export function validateWorkflow(nodes = [], edges = []) {
  const issues = [];

  // helpers
  const nodeById = new Map(nodes.map((n) => [n.id, n]));
  const incoming = new Map(); // nodeId -> [edge,...]
  const outgoing = new Map();

  nodes.forEach((n) => {
    incoming.set(n.id, []);
    outgoing.set(n.id, []);
  });

  edges.forEach((e) => {
    if (!incoming.has(e.target)) incoming.set(e.target, []);
    if (!outgoing.has(e.source)) outgoing.set(e.source, []);
    incoming.get(e.target).push(e);
    outgoing.get(e.source).push(e);
  });

  // Rule A: Start node constraints
  const startNodes = nodes.filter((n) => n.type === "start");
  if (startNodes.length === 0) {
    issues.push({
      id: "no-start",
      severity: "error",
      message: "Workflow has no START node.",
      nodeIds: [],
    });
  }
  startNodes.forEach((s) => {
    const inc = incoming.get(s.id) || [];
    if (inc.length > 0) {
      issues.push({
        id: `start-incoming-${s.id}`,
        severity: "error",
        message: `Start node "${s.data?.label || s.id}" should not have incoming edges.`,
        nodeIds: [s.id],
      });
    }
    const out = outgoing.get(s.id) || [];
    if (out.length === 0) {
      issues.push({
        id: `start-no-out-${s.id}`,
        severity: "warn",
        message: `Start node "${s.data?.label || s.id}" has no outgoing edges.`,
        nodeIds: [s.id],
      });
    }
  });

  // Rule B: End node constraints
  const endNodes = nodes.filter((n) => n.type === "end");
  if (endNodes.length === 0) {
    issues.push({
      id: "no-end",
      severity: "error",
      message: "Workflow has no END node.",
      nodeIds: [],
    });
  }
  endNodes.forEach((eNode) => {
    const out = outgoing.get(eNode.id) || [];
    if (out.length > 0) {
      issues.push({
        id: `end-outgoing-${eNode.id}`,
        severity: "error",
        message: `End node "${eNode.data?.label || eNode.id}" should not have outgoing edges.`,
        nodeIds: [eNode.id],
      });
    }
    const inc = incoming.get(eNode.id) || [];
    if (inc.length === 0) {
      issues.push({
        id: `end-no-in-${eNode.id}`,
        severity: "warn",
        message: `End node "${eNode.data?.label || eNode.id}" has no incoming edges.`,
        nodeIds: [eNode.id],
      });
    }
  });

  // Rule C: Approval nodes should have at least 2 outgoing (Yes/No)
  const approvalNodes = nodes.filter((n) => n.type === "approval");
  approvalNodes.forEach((a) => {
    const out = outgoing.get(a.id) || [];
    if (out.length < 2) {
      issues.push({
        id: `approval-branch-${a.id}`,
        severity: "warn",
        message: `Approval node "${a.data?.label || a.id}" has less than 2 outgoing edges (consider Yes/No branches).`,
        nodeIds: [a.id],
      });
    }
  });

  // Rule D: Isolated nodes (no incoming and no outgoing)
  nodes.forEach((n) => {
    const inc = incoming.get(n.id) || [];
    const out = outgoing.get(n.id) || [];
    if (inc.length === 0 && out.length === 0) {
      issues.push({
        id: `isolated-${n.id}`,
        severity: "warn",
        message: `Node "${n.data?.label || n.id}" is isolated (no incoming or outgoing edges).`,
        nodeIds: [n.id],
      });
    }
  });

  // Rule E: Unreachable nodes (from any start)
  const adj = new Map();
  nodes.forEach((n) => adj.set(n.id, []));
  edges.forEach((e) => {
    if (adj.has(e.source)) adj.get(e.source).push(e.target);
  });

  const visited = new Set();
  const queue = [];
  startNodes.forEach((s) => {
    visited.add(s.id);
    queue.push(s.id);
  });
  while (queue.length) {
    const cur = queue.shift();
    (adj.get(cur) || []).forEach((nbr) => {
      if (!visited.has(nbr)) {
        visited.add(nbr);
        queue.push(nbr);
      }
    });
  }
  nodes.forEach((n) => {
    if (!visited.has(n.id)) {
      issues.push({
        id: `unreachable-${n.id}`,
        severity: "warn",
        message: `Node "${n.data?.label || n.id}" is unreachable from any Start node.`,
        nodeIds: [n.id],
      });
    }
  });

  // Rule F: Cycle detection (directed)
  const WHITE = 0, GRAY = 1, BLACK = 2;
  const color = {};
  nodes.forEach((n) => (color[n.id] = WHITE));
  const cycleNodes = new Set();
  function dfs(u) {
    color[u] = GRAY;
    (adj.get(u) || []).forEach((v) => {
      if (color[v] === WHITE) dfs(v);
      else if (color[v] === GRAY) {
        cycleNodes.add(u);
        cycleNodes.add(v);
      }
    });
    color[u] = BLACK;
  }
  nodes.forEach((n) => {
    if (color[n.id] === WHITE) dfs(n.id);
  });

  if (cycleNodes.size > 0) {
    issues.push({
      id: "cycle-detected",
      severity: "error",
      message: `Cycle detected in workflow involving nodes: ${Array.from(cycleNodes).slice(0, 6).join(", ")}${cycleNodes.size > 6 ? "..." : ""}`,
      nodeIds: Array.from(cycleNodes),
    });
  }

  // Summary info
  issues.push({
    id: "summary",
    severity: "info",
    message: `Nodes: ${nodes.length}, Edges: ${edges.length}`,
    nodeIds: [],
  });

  return issues;
}
