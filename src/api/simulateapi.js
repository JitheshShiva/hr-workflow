export async function simulateWorkflowGraph(workflow) {
  try {
    // Send workflow graph to mock server
    const res = await fetch("http://localhost:3001/simulate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(workflow)
    });

    if (!res.ok) throw new Error("Simulation failed");

    return await res.json();
  } catch (err) {
    console.error("Simulation Error:", err);
    return { error: true, message: err.message };
  }
}
