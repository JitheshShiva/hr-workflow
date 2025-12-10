import { create } from "zustand";

export const useWorkflowStore = create((set) => ({
  // --------------------------
  // CORE STATE
  // --------------------------
  nodes: [],
  edges: [],
  selectedNode: null,

  // Validation results (structured objects)
  validationResults: [],

  // Simulation state
  simActiveNode: null,
  simActiveEdge: null,

  // --------------------------
  // BASIC SETTERS
  // --------------------------
  setNodes: (payload) =>
    set((state) => {
      const next =
        typeof payload === "function" ? payload(state.nodes) : payload;

      return { nodes: Array.isArray(next) ? next : state.nodes };
    }),

  setEdges: (payload) =>
    set((state) => {
      const next =
        typeof payload === "function" ? payload(state.edges) : payload;

      return { edges: Array.isArray(next) ? next : state.edges };
    }),

  // --------------------------
  // SELECTION
  // --------------------------
  setSelectedNode: (node) => set({ selectedNode: node }),
  clearSelectedNode: () => set({ selectedNode: null }),

  // --------------------------
  // UPDATE NODE DATA
  // --------------------------
  updateNodeData: (id, newData) =>
    set((state) => {
      const updatedNodes = state.nodes.map((node) =>
        node.id === id
          ? { ...node, data: { ...node.data, ...newData } }
          : node
      );

      const updatedSelected =
        state.selectedNode?.id === id
          ? {
              ...state.selectedNode,
              data: { ...state.selectedNode.data, ...newData },
            }
          : state.selectedNode;

      return {
        nodes: updatedNodes,
        selectedNode: updatedSelected,
      };
    }),

  // --------------------------
  // UPDATE EDGE LABEL
  // --------------------------
  updateEdgeLabel: (id, newLabel) =>
    set((state) => ({
      edges: state.edges.map((edge) =>
        edge.id === id ? { ...edge, label: newLabel } : edge
      ),
    })),

  // --------------------------
  // VALIDATION ENGINE
  // --------------------------
  setValidationResults: (results) => set({ validationResults: results }),

  runValidation: () =>
    set((state) => {
      const nodes = state.nodes;
      const edges = state.edges;
      let issues = [];

      // Rule: Exactly one Start node
      const startNodes = nodes.filter((n) => n.type === "start");
      if (startNodes.length === 0)
        issues.push({
          id: "no-start",
          severity: "error",
          message: "No Start node found.",
          nodeIds: [],
        });
      if (startNodes.length > 1)
        issues.push({
          id: "multi-start",
          severity: "warn",
          message: "Multiple Start nodes detected.",
          nodeIds: startNodes.map((n) => n.id),
        });

      // Rule: At least one End node
      const endNodes = nodes.filter((n) => n.type === "end");
      if (endNodes.length === 0)
        issues.push({
          id: "no-end",
          severity: "error",
          message: "No End node found.",
          nodeIds: [],
        });

      // Rule: Non-start nodes must have incoming edges
      nodes.forEach((node) => {
        if (node.type === "start") return;

        const incoming = edges.filter((e) => e.target === node.id).length;

        if (incoming === 0)
          issues.push({
            id: `incoming-${node.id}`,
            severity: "error",
            message: `"${node.data.label}" has no incoming connection.`,
            nodeIds: [node.id],
          });
      });

      // Rule: Non-end nodes must have outgoing edges
      nodes.forEach((node) => {
        if (node.type === "end") return;

        const outgoing = edges.filter((e) => e.source === node.id).length;

        if (outgoing === 0)
          issues.push({
            id: `outgoing-${node.id}`,
            severity: "warn",
            message: `"${node.data.label}" has no outgoing connection.`,
            nodeIds: [node.id],
          });
      });

      return { validationResults: issues };
    }),

  // --------------------------
  // WORKFLOW IMPORT/LOAD
  // --------------------------
  loadWorkflow: (wf) =>
    set(() => ({
      nodes: Array.isArray(wf.nodes) ? wf.nodes : [],
      edges: Array.isArray(wf.edges) ? wf.edges : [],
      selectedNode: null,
      validationResults: [],
    })),

  // --------------------------
  // SIMULATION FUNCTIONS
  // --------------------------
  setSimActiveNode: (nodeId) => set({ simActiveNode: nodeId }),
  setSimActiveEdge: (edgeId) => set({ simActiveEdge: edgeId }),

  clearSimulation: () =>
    set({
      simActiveNode: null,
      simActiveEdge: null,
    }),
}));

