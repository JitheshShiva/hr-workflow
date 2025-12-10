import React, { useCallback, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  applyNodeChanges,
  applyEdgeChanges,
} from "reactflow";

import "reactflow/dist/style.css";

// Node components
import StartNode from "../nodes/StartNode";
import TaskNode from "../nodes/TaskNode";
import ApprovalNode from "../nodes/ApprovalNode";
import AutomatedNode from "../nodes/AutomatedNode";
import EndNode from "../nodes/EndNode";

// Professional custom edge
import StyledEdge from "../edges/StyledEdge";

// Node type map
const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
};

// Register custom edge type
const edgeTypes = {
  styled: StyledEdge,
};

import { useWorkflowStore } from "../../store/workflowStore";

function WorkflowCanvas() {
  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);

  const setNodes = useWorkflowStore((s) => s.setNodes);
  const setEdges = useWorkflowStore((s) => s.setEdges);
  const setSelectedNode = useWorkflowStore((s) => s.setSelectedNode);
  const updateEdgeLabel = useWorkflowStore((s) => s.updateEdgeLabel);

  // simulation highlighting
  const simActiveNode = useWorkflowStore((s) => s.simActiveNode);
  const simActiveEdge = useWorkflowStore((s) => s.simActiveEdge);

  const runValidation = useWorkflowStore((s) => s.runValidation);

  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const [selectedEdge, setSelectedEdge] = useState(null);

  // node/edge handlers unchanged...
  const onNodeClick = useCallback((event, node) => {
    event.stopPropagation();
    setSelectedNode(node);
    setSelectedEdge(null);
  }, [setSelectedNode]);

  const onEdgeClick = useCallback((event, edge) => {
    event.stopPropagation();
    setSelectedEdge(edge);
    setSelectedNode(null);
  }, []);

  const onNodesChange = useCallback(
    (changes) => {
      setNodes((prev) => applyNodeChanges(changes, prev || []));
      runValidation();
    },
    [setNodes, runValidation]
  );

  const onEdgesChange = useCallback(
    (changes) => {
      setEdges((prev) => applyEdgeChanges(changes, prev || []));
      runValidation();
    },
    [setEdges, runValidation]
  );

  const onConnect = useCallback(
    (params) => {
      const sourceNode = nodes.find((n) => n.id === params.source);
      const targetNode = nodes.find((n) => n.id === params.target);
      if (!sourceNode || !targetNode) return;

      if (targetNode.type === "start") {
        alert("Start node cannot have incoming edges.");
        return;
      }
      if (sourceNode.type === "end") {
        alert("End node cannot have outgoing edges.");
        return;
      }

      setEdges((prev) => [
        ...prev,
        {
          ...params,
          id: `e-${params.source}-${params.target}-${Date.now()}`,
          label: "edge",
          type: "styled",
        },
      ]);

      runValidation();
    },
    [nodes, setEdges, runValidation]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
  (event) => {
    event.preventDefault();
    if (!reactFlowInstance) return;

    const type = event.dataTransfer.getData("application/reactflow");
    if (!type) return;

    const position = reactFlowInstance.project({
      x: event.clientX,
      y: event.clientY,
    });

    // --- FULL DEFAULT NODE SCHEMA ---
    const defaultData = {
      start: {
        label: "Start",
        description: "",
      },
      task: {
        label: "Task",
        description: "",
        assignedTo: "",
        dueDate: "",
      },
      approval: {
        label: "Approval",
        approver: "",
        condition: "",
      },
      automated: {
        label: "Automated Step",
        actionType: "",
        summary: "",
        config: {},
      },
      end: {
        label: "End",
        notes: "",
      },
    };

    const newNode = {
      id: `${type}-${Date.now()}`,
      type,
      position,
      data: defaultData[type] || { label: `${type} node` },
    };

    setNodes((prev) => [...prev, newNode]);
    runValidation();
  },
  [reactFlowInstance, setNodes, runValidation]
);


  // apply highlight styles to nodes/edges for the simulation
  const displayedNodes = (nodes || []).map((n) => {
    if (simActiveNode && n.id === simActiveNode) {
      return {
        ...n,
        style: {
          ...(n.style || {}),
          border: "3px solid #1976d2",
          boxShadow: "0 10px 30px rgba(25,118,210,0.18)",
        },
      };
    }
    // clear visual highlight if previously set on node objects
    if (n.style && n.style.__validationHighlight) {
      const { __validationHighlight, ...rest } = n.style;
      return { ...n, style: rest };
    }
    return n;
  });

  const displayedEdges = (edges || []).map((e) => {
    if (simActiveEdge && e.id === simActiveEdge) {
      return {
        ...e,
        animated: true,
        style: {
          ...(e.style || {}),
          stroke: "#1976d2",
          strokeWidth: 3,
        },
        type: "styled", // ensure custom render
      };
    }
    return { ...e, type: "styled" };
  });

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <ReactFlow
        nodes={displayedNodes}
        edges={displayedEdges}
        nodeTypes={nodeTypes}
        edgeTypes={{ styled: StyledEdge }}
        onInit={setReactFlowInstance}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onEdgeClick={onEdgeClick}
        onDrop={onDrop}
        onDragOver={onDragOver}
        fitView
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>

      {selectedEdge && (
        <div style={{
          position: "absolute",
          bottom: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          padding: "15px",
          background: "white",
          border: "1px solid #ccc",
          borderRadius: "8px",
          zIndex: 1000,
          minWidth: "250px",
          boxShadow: "0px 2px 6px rgba(0,0,0,0.15)",
        }}>
          <h4>Edit Edge Label</h4>
          <input
            value={selectedEdge.label}
            onChange={(e) => updateEdgeLabel(selectedEdge.id, e.target.value)}
            style={{ width: "100%", padding: "8px", marginBottom: "10px", border: "1px solid #aaa", borderRadius: "4px" }}
          />
          <button onClick={() => setSelectedEdge(null)} style={{ padding: "8px 12px", background: "#1976d2", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", width: "100%" }}>
            Done
          </button>
        </div>
      )}
    </div>
  );
}

export default WorkflowCanvas;




