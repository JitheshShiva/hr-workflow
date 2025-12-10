import React from "react";
import { Handle, Position } from "reactflow";
import { ClipboardList } from "lucide-react";
import { useWorkflowStore } from "../../store/workflowStore";

export default function TaskNode({ id, data }) {
  const simActiveNode = useWorkflowStore((s) => s.simActiveNode);
  const isActive = simActiveNode === id;

  return (
    <div
      style={{
        padding: "14px 18px",
        background: "#f6f9ff",
        border: `2px solid ${isActive ? "#3498db" : "#2980b9"}`,
        borderRadius: 12,
        boxShadow: isActive
          ? "0 0 12px rgba(52,152,219,0.35)"
          : "0 2px 6px rgba(0,0,0,0.08)",
        minWidth: 160,
        transition: "0.2s ease-in-out",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <ClipboardList size={20} color="#2980b9" />
        <div>
          <div style={{ fontWeight: 700 }}>Task</div>
          <div style={{ fontSize: 12, opacity: 0.8 }}>{data.label}</div>
        </div>
      </div>

      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}


