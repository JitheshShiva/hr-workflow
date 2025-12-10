import React from "react";
import NodeEditorPanel from "../forms/NodeEditorPanel";
import ValidationPanel from "../validation/validationPanel";
import ExecutionPanel from "../execution/ExecutionPanel";
import SandboxPanel from "../sandbox/SandboxPanel";   // IMPORT SANDBOX PANEL

export default function RightPanel({ activeTab, setActiveTab }) {
  return (
    <div
      style={{
        width: 340,
        height: "100vh",
        background: "#fff",
        borderLeft: "1px solid #ddd",
        display: activeTab === "none" ? "none" : "flex",
        flexDirection: "column",
        position: "relative",
        zIndex: 3000,
      }}
    >
      {/* TAB HEADERS */}
      <div
        style={{
          display: "flex",
          borderBottom: "1px solid #ddd",
        }}
      >
        {["editor", "validation", "execution", "sandbox"].map((tab) => (
          <div
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              flex: 1,
              textAlign: "center",
              padding: "10px",
              cursor: "pointer",
              background: activeTab === tab ? "#f5f5f5" : "white",
              fontWeight: activeTab === tab ? "bold" : "normal",
              borderBottom:
                activeTab === tab
                  ? "3px solid #1976d2"
                  : "3px solid transparent",
            }}
          >
            {tab === "editor" && "Node Editor"}
            {tab === "validation" && "Validation"}
            {tab === "execution" && "Execution"}
            {tab === "sandbox" && "Sandbox"} {/* NEW TAB LABEL */}
          </div>
        ))}
      </div>

      {/* PANEL CONTENT */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        {activeTab === "editor" && <NodeEditorPanel />}
        {activeTab === "validation" && <ValidationPanel open={true} />}
        {activeTab === "execution" && <ExecutionPanel />}
        {activeTab === "sandbox" && <SandboxPanel />} {/* NEW TAB CONTENT */}
      </div>
    </div>
  );
}

