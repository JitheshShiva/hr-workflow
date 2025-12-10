// src/components/sidebar/Sidebar.jsx
import React from "react";

const nodeTypes = [
  { type: "start", label: "Start Node" },
  { type: "task", label: "Task Node" },
  { type: "approval", label: "Approval Node" },
  { type: "automated", label: "Automated Step" },
  { type: "end", label: "End Node" },
];

function Sidebar() {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div className="sidebar" style={{ padding: "15px", width: "200px", background: "#f4f4f4", borderRight: "1px solid #ccc" }}>
      <h3>Nodes</h3>

      {nodeTypes.map((node) => (
        <div
          key={node.type}
          className="sidebar-item"
          draggable
          onDragStart={(e) => onDragStart(e, node.type)}
          style={{
            padding: "10px",
            marginBottom: "10px",
            background: "white",
            cursor: "grab",
            border: "1px solid #aaa",
            borderRadius: "5px",
          }}
        >
          {node.label}
        </div>
      ))}

      <div style={{ marginTop: "20px", color: "#555", fontSize: "13px" }}>
        Drag a node onto the canvas
      </div>
    </div>
  );
}

export default Sidebar;

