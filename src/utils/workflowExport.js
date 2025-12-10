export function exportWorkflow(nodes, edges) {
  try {
    if (!Array.isArray(nodes) || !Array.isArray(edges)) {
      alert("Workflow is empty or invalid.");
      return;
    }

    const workflow = {
      nodes,
      edges,
      exportedAt: new Date().toISOString(),
    };

    const json = JSON.stringify(workflow, null, 2);

    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "workflow.json";
    a.click();

    URL.revokeObjectURL(url);

    alert("Workflow exported successfully!");
  } catch (err) {
    console.error("Export failed:", err);
    alert("Failed to export workflow. Check console for details.");
  }
}
