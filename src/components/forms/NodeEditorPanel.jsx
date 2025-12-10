import React from "react";
import { useWorkflowStore } from "../../store/workflowStore";

export default function NodeEditorPanel() {
  const selectedNode = useWorkflowStore((s) => s.selectedNode);
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);
  const clearSelectedNode = useWorkflowStore((s) => s.clearSelectedNode);

  if (!selectedNode) return null;

  const { type, data } = selectedNode;

  // Generic handler
  const handleChange = (key, value) => {
    updateNodeData(selectedNode.id, { [key]: value });
  };

  return (
    <div
      style={{
        width: "320px",
        height: "100vh",
        background: "#fff",
        borderLeft: "1px solid #ddd",
        padding: "18px",
        overflowY: "auto",
        boxShadow: "-2px 0 8px rgba(0,0,0,0.06)",
      }}
    >
      {/* TITLE */}
      <h2 style={{ margin: "0 0 10px", fontSize: "20px", fontWeight: 600 }}>
        Node Settings
      </h2>
      <p style={{ margin: "0 0 15px", color: "#666" }}>
        Configure the selected workflow step.
      </p>

      {/* SECTION TITLE */}
      <div
        style={{
          fontSize: "12px",
          fontWeight: 600,
          color: "#888",
          marginBottom: 6,
          textTransform: "uppercase",
        }}
      >
        Basic Details
      </div>

      {/* LABEL */}
      <label style={labelStyle}>Title</label>
      <input
        type="text"
        value={data.label || ""}
        onChange={(e) => handleChange("label", e.target.value)}
        style={inputStyle}
        placeholder="Enter step title"
      />

      {/* DESCRIPTION */}
      <label style={labelStyle}>Description</label>
      <textarea
        value={data.description || ""}
        onChange={(e) => handleChange("description", e.target.value)}
        style={textAreaStyle}
        placeholder="Describe this workflow step..."
      />

      {/* CONDITIONAL FIELDS BASED ON NODE TYPE */}
      {type === "task" && (
        <>
          <div style={sectionHeader}>Task Properties</div>

          <label style={labelStyle}>Assigned To</label>
          <input
            type="text"
            value={data.assignedTo || ""}
            onChange={(e) => handleChange("assignedTo", e.target.value)}
            style={inputStyle}
            placeholder="Employee / Department"
          />

          <label style={labelStyle}>Due Date</label>
          <input
            type="date"
            value={data.dueDate || ""}
            onChange={(e) => handleChange("dueDate", e.target.value)}
            style={inputStyle}
          />
        </>
      )}

      {type === "approval" && (
        <>
          <div style={sectionHeader}>Approval Settings</div>

          <label style={labelStyle}>Approver</label>
          <input
            type="text"
            value={data.approver || ""}
            onChange={(e) => handleChange("approver", e.target.value)}
            style={inputStyle}
            placeholder="Manager / Lead"
          />

          <label style={labelStyle}>Condition</label>
          <input
            type="text"
            value={data.condition || ""}
            onChange={(e) => handleChange("condition", e.target.value)}
            style={inputStyle}
            placeholder="e.g. Amount > 5000"
          />
        </>
      )}

      {type === "automated" && (
        <>
          <div style={sectionHeader}>Automation Settings</div>

          <label style={labelStyle}>Action Type</label>
          <input
            type="text"
            value={data.actionType || ""}
            onChange={(e) => handleChange("actionType", e.target.value)}
            style={inputStyle}
            placeholder="Webhook / Script / Trigger"
          />

          <label style={labelStyle}>Summary</label>
          <textarea
            value={data.summary || ""}
            onChange={(e) => handleChange("summary", e.target.value)}
            style={textAreaStyle}
            placeholder="Automation details..."
          />
        </>
      )}

      {/* CLOSE BUTTON */}
      <button
        onClick={clearSelectedNode}
        style={{
          marginTop: "20px",
          width: "100%",
          background: "#1976d2",
          color: "white",
          border: "none",
          padding: "10px 14px",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        Close
      </button>
    </div>
  );
}

/* ------------------------- */
/* Shared Styles */
/* ------------------------- */

const labelStyle = {
  fontSize: "13px",
  fontWeight: 500,
  marginBottom: 4,
  display: "block",
  color: "#444",
};

const inputStyle = {
  width: "100%",
  padding: "8px",
  marginBottom: "16px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px",
};

const textAreaStyle = {
  width: "100%",
  height: "70px",
  padding: "8px",
  marginBottom: "16px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px",
  resize: "none",
};

const sectionHeader = {
  marginTop: "20px",
  marginBottom: "10px",
  fontSize: "12px",
  fontWeight: 600,
  color: "#666",
  textTransform: "uppercase",
};


