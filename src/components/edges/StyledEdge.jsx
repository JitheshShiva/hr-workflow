// src/components/edges/StyledEdge.jsx
import React from "react";
import { BaseEdge, getBezierPath } from "reactflow";
import { useWorkflowStore } from "../../store/workflowStore";

function StyledEdge({ id, sourceX, sourceY, targetX, targetY, label }) {
  const simActiveEdge = useWorkflowStore((s) => s.simActiveEdge);

  const isActive = simActiveEdge === id;

  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
  });

  return (
    <>
      {/* Main curved edge with simulation highlight */}
      <BaseEdge
        id={id}
        path={edgePath}
        style={{
          stroke: isActive ? "#ff9800" : "#444",
          strokeWidth: isActive ? 4 : 2,
          transition: "0.2s ease",
          filter: isActive ? "drop-shadow(0 0 6px #ff9800)" : "none",
        }}
      />

      {/* Floating label pill */}
      <foreignObject
        width={80}
        height={40}
        x={labelX - 40}
        y={labelY - 20}
        style={{ overflow: "visible" }}
      >
        <div
          style={{
            padding: "4px 10px",
            background: isActive ? "#ffecb3" : "white",
            borderRadius: "20px",
            boxShadow: isActive
              ? "0 0 8px rgba(255,152,0,0.6)"
              : "0 2px 6px rgba(0,0,0,0.25)",
            fontSize: "12px",
            fontWeight: 500,
            color: "#333",
            border: "1px solid #ddd",
            transition: "0.2s ease",
          }}
        >
          {label}
        </div>
      </foreignObject>
    </>
  );
}

export default StyledEdge;
