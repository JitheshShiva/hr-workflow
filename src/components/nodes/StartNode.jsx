import React from "react";
import { Handle, Position } from "reactflow";
import { PlayCircle } from "lucide-react";
import { useWorkflowStore } from "../../store/workflowStore";

export default function StartNode({ id, data }) {
  const simActiveNode = useWorkflowStore((s) => s.simActiveNode);
  const isActive = simActiveNode === id;

  return (
    <div
      style={{
        padding: "14px 18px",
        background: "#f5fff6",
        border: `2px solid ${isActive ? "#2ecc71" : "#27ae60"}`,
        borderRadius: 12,
        boxShadow: isActive
          ? "0 0 12px rgba(39,174,96,0.35)"
          : "0 2px 6px rgba(0,0,0,0.08)",
        minWidth: 160,
        transition: "0.2s ease-in-out",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <PlayCircle size={20} color="#27ae60" />
        <div>
          <div style={{ fontWeight: 700 }}>START</div>
          <div style={{ fontSize: 12, opacity: 0.8 }}>{data.label}</div>
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

