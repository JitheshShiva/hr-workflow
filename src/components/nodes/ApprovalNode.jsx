import React from "react";
import { Handle, Position } from "reactflow";
import { CheckCircle } from "lucide-react";
import { useWorkflowStore } from "../../store/workflowStore";

export default function ApprovalNode({ id, data }) {
  const simActiveNode = useWorkflowStore((s) => s.simActiveNode);
  const isActive = simActiveNode === id;

  return (
    <div
      style={{
        padding: "14px 18px",
        background: "#faf5ff",
        border: `2px solid ${isActive ? "#9b59b6" : "#8e44ad"}`,
        borderRadius: 12,
        boxShadow: isActive
          ? "0 0 12px rgba(142,68,173,0.35)"
          : "0 2px 6px rgba(0,0,0,0.08)",
        minWidth: 160,
        transition: "0.2s ease-in-out",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <CheckCircle size={20} color="#8e44ad" />
        <div>
          <div style={{ fontWeight: 700 }}>Approval</div>
          <div style={{ fontSize: 12, opacity: 0.8 }}>{data.label}</div>
        </div>
      </div>

      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}



