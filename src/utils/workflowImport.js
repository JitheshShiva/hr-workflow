import { useWorkflowStore } from "../store/workflowStore";

export function importWorkflow() {
  // Create a hidden file picker
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".json";

  input.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target.result);

        if (!json.nodes || !json.edges) {
          alert(" Invalid workflow file.");
          return;
        }

        // load into zustand store
        const { loadWorkflow, runValidation } = useWorkflowStore.getState();
        loadWorkflow(json);

        // re-run validation
        runValidation();

        alert("✅ Workflow imported successfully!");
      } catch (err) {
        console.error("Import failed:", err);
        alert(" Failed to import workflow.");
      }
    };

    reader.readAsText(file);
  };

  input.click();
}
