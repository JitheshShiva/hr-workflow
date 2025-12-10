import React from "react";
import { Handle, Position } from "reactflow";
import { Square } from "lucide-react";
import { useWorkflowStore } from "../../store/workflowStore";

export default function EndNode({ id, data }) {
  const simActiveNode = useWorkflowStore((s) => s.simActiveNode);
  const isActive = simActiveNode === id;

  return (
    <div
      style={{
        padding: "14px 18px",
        background: "#fff6f6",
        border: `2px solid ${isActive ? "#e74c3c" : "#c0392b"}`,
        borderRadius: 12,
        boxShadow: isActive
          ? "0 0 12px rgba(231,76,60,0.35)"
          : "0 2px 6px rgba(0,0,0,0.08)",
        minWidth: 160,
        transition: "0.2s ease-in-out",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Square size={20} color="#c0392b" />
        <div>
          <div style={{ fontWeight: 700 }}>END</div>
          <div style={{ fontSize: 12, opacity: 0.8 }}>{data.label}</div>
        </div>
      </div>

      <Handle type="target" position={Position.Top} />
    </div>
  );
}



