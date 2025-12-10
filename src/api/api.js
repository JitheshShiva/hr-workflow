// src/api/api.js

const API_URL = "http://localhost:3001";

// -------------------------
// SAVE WORKFLOW TO JSON SERVER
// -------------------------
export async function saveWorkflow(nodes, edges) {
  try {
    const res = await fetch(`${API_URL}/workflow`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nodes, edges }),
    });

    return await res.json();
  } catch (err) {
    console.error("Save workflow failed:", err);
    throw err;
  }
}

// -------------------------
// LOAD WORKFLOW FROM JSON SERVER
// -------------------------
export async function loadWorkflow() {
  try {
    const res = await fetch(`${API_URL}/workflow`);
    const data = await res.json();
    return data || { nodes: [], edges: [] };
  } catch (err) {
    console.error("Load workflow failed:", err);
    return { nodes: [], edges: [] };
  }
}
