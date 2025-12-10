import React, { useState } from "react";
import { useWorkflowStore } from "../../store/workflowStore";

export default function SandboxPanel() {
  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);

  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRun = async () => {
    setLoading(true);
    setLogs([]);
    setError("");

    try {
      const response = await fetch("http://localhost:4000/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nodes, edges }),
      });

      const data = await response.json();

      if (!data.success) {
        setError("Simulation failed.");
        setLogs([]);
      } else if (Array.isArray(data.log)) {
        setLogs(data.log);
      } else {
        setError("Invalid response format from server.");
      }
    } catch (err) {
      console.error(err);
      setError("Server error: Unable to connect to /simulate API");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: 16 }}>
      <h3>Workflow Sandbox</h3>

      <button
        onClick={handleRun}
        style={{
          padding: "8px 12px",
          background: "#1976d2",
          color: "white",
          borderRadius: 4,
          border: "none",
          cursor: "pointer",
          marginBottom: 12,
        }}
      >
        {loading ? "Running..." : "Run Simulation"}
      </button>

      {/* ERROR MESSAGE */}
      {error && (
        <div
          style={{
            background: "#ffebee",
            padding: 10,
            borderRadius: 6,
            color: "#b00020",
            marginBottom: 10,
            border: "1px solid #ffcdd2",
          }}
        >
          {error}
        </div>
      )}

      {/* LOG CONTAINER */}
      <div
        style={{
          background: "#f5f5f5",
          padding: 10,
          borderRadius: 6,
          height: "70vh",
          overflowY: "auto",
          fontSize: 14,
          whiteSpace: "pre-wrap",
        }}
      >
        {logs.length === 0 && !error ? (
          <p>No logs yet. Click "Run Simulation".</p>
        ) : (
          logs.map((log, index) => (
            <div key={index} style={{ marginBottom: 6 }}>
              {log}
            </div>
          ))
        )}
      </div>
    </div>
  );
}