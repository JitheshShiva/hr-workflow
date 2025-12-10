import { ReactFlowProvider } from "reactflow";
import Sidebar from "./components/sidebar/Sidebar";
import WorkflowCanvas from "./components/canvas/WorkflowCanvas";
import RightPanel from "./components/panels/RightPanel";

import { exportWorkflow } from "./utils/workflowExport";
import { useWorkflowStore } from "./store/workflowStore";

import { loadWorkflow, saveWorkflow } from "./api/api"; // <-- NEW
import { useState, useEffect } from "react";

function App() {
  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);

  const setNodes = useWorkflowStore((s) => s.setNodes);
  const setEdges = useWorkflowStore((s) => s.setEdges);
  const runValidation = useWorkflowStore((s) => s.runValidation);

  const [activeTab, setActiveTab] = useState("none");

  // ---------------------------------------------
  // LOAD WORKFLOW AUTOMATICALLY FROM BACKEND
  // ---------------------------------------------
  useEffect(() => {
    async function fetchData() {
      const data = await loadWorkflow();
      setNodes(data.nodes || []);
      setEdges(data.edges || []);
    }
    fetchData();
  }, [setNodes, setEdges]);

  // ---------------------------------------------
  // EXPORT WORKFLOW TO FILE (unchanged)
  // ---------------------------------------------
  const handleExport = () => exportWorkflow(nodes, edges);

  // ---------------------------------------------
  // IMPORT WORKFLOW FROM BACKEND (new)
  // ---------------------------------------------
  const handleImport = async () => {
    const data = await loadWorkflow();
    setNodes(data.nodes || []);
    setEdges(data.edges || []);
    alert("Workflow loaded from backend!");
  };

  // ---------------------------------------------
  // SAVE WORKFLOW TO BACKEND (new)
  // ---------------------------------------------
  const handleSaveToServer = async () => {
    await saveWorkflow(nodes, edges);
    alert("Workflow saved to backend!");
  };

  // ---------------------------------------------
  // VALIDATE WORKFLOW
  // ---------------------------------------------
  const handleValidate = () => {
    runValidation();
    setActiveTab("validation");
  };

  return (
    <ReactFlowProvider>
      <div
        style={{
          display: "flex",
          width: "100vw",
          height: "100vh",
          position: "relative",
        }}
      >
        {/* LEFT SIDEBAR */}
        <Sidebar />

        {/* MAIN CANVAS */}
        <div style={{ flex: 1, position: "relative" }}>
          {/* TOP BUTTON BAR */}
          <div
            style={{
              position: "absolute",
              top: 10,
              left: 10,
              display: "flex",
              gap: "10px",
              zIndex: 2000,
            }}
          >
            <button
              onClick={handleImport}
              style={{
                padding: "8px 16px",
                background: "#444",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Load from Server
            </button>

            <button
              onClick={handleSaveToServer}
              style={{
                padding: "8px 16px",
                background: "#27ae60",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Save to Server
            </button>

            <button
              onClick={handleExport}
              style={{
                padding: "8px 16px",
                background: "#1976d2",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Export Workflow
            </button>

            <button
              onClick={handleValidate}
              style={{
                padding: "8px 16px",
                background: "#f39c12",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Validate Workflow
            </button>
          </div>

          <WorkflowCanvas setActiveTab={setActiveTab} />
        </div>

        {/* RIGHT PANEL */}
        <RightPanel activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </ReactFlowProvider>
  );
}

export default App;
