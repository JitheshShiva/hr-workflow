// src/components/execution/ExecutionPanel.jsx
import React, { useEffect, useRef, useState } from "react";
import { createSimulator } from "../../utils/simulateWorkflow";
import { useWorkflowStore } from "../../store/workflowStore";

export default function ExecutionPanel() {
  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);
  const setSimActiveNode = useWorkflowStore((s) => s.setSimActiveNode);
  const setSimActiveEdge = useWorkflowStore((s) => s.setSimActiveEdge);
  const clearSim = useWorkflowStore((s) => s.clearSimulation);

  const simRef = useRef(null);
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState(700); // ms delay

  useEffect(() => {
    // cleanup on unmount
    return () => {
      if (simRef.current) simRef.current.reset();
      clearSim();
    };
  }, [clearSim]);

  const onStep = (nodeId, edgeId) => {
    setSimActiveNode(nodeId);
    setSimActiveEdge(edgeId);
  };

  const handleStart = async () => {
    if (running && !paused) return;
    // create a fresh simulator with current graph
    simRef.current = createSimulator({
      nodes,
      edges,
      delay: speed,
      onStep,
    });
    setRunning(true);
    setPaused(false);
    await simRef.current.start();
    // when done, reset states
    setRunning(false);
    setPaused(false);
  };

  const handlePause = () => {
    if (!simRef.current) return;
    simRef.current.pause();
    setPaused(true);
  };

  const handleResume = async () => {
    if (!simRef.current) return;
    setPaused(false);
    await simRef.current.resume();
  };

  const handleReset = () => {
    if (simRef.current) simRef.current.reset();
    clearSim();
    setRunning(false);
    setPaused(false);
  };

  return (
    <div style={{
      position: "absolute",
      top: 10,
      right: 10,
      zIndex: 2200,
      background: "white",
      padding: 10,
      borderRadius: 8,
      border: "1px solid #ddd",
      display: "flex",
      gap: 8,
      alignItems: "center",
    }}>
      <button onClick={handleStart} style={btnStyle}>Play</button>
      <button onClick={handlePause} style={btnStyle}>Pause</button>
      <button onClick={handleResume} style={btnStyle}>Resume</button>
      <button onClick={handleReset} style={btnStyle}>Reset</button>

      <div style={{ display:"flex", alignItems:"center", gap:6, marginLeft:8 }}>
        <label style={{fontSize:12}}>Speed</label>
        <select value={speed} onChange={(e)=>setSpeed(Number(e.target.value))}>
          <option value={1200}>Slow</option>
          <option value={700}>Normal</option>
          <option value={350}>Fast</option>
        </select>
      </div>
    </div>
  );
}

const btnStyle = {
  padding: "6px 10px",
  borderRadius: 6,
  border: "1px solid #bbb",
  background: "#fff",
  cursor: "pointer",
};
