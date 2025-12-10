// src/components/validation/ValidationPanel.jsx
import React, { useEffect, useState } from "react";
import { useWorkflowStore } from "../../store/workflowStore";

function ValidationPanel({ open, onClose }) {
  const nodes = useWorkflowStore((s) => s.nodes);
  const setNodes = useWorkflowStore((s) => s.setNodes);
  const validationResults = useWorkflowStore((s) => s.validationResults);
  const setValidationResults = useWorkflowStore((s) => s.setValidationResults);
  const setSelectedNode = useWorkflowStore((s) => s.setSelectedNode);

  const [localIssues, setLocalIssues] = useState([]);

  useEffect(() => {
    setLocalIssues(validationResults || []);
    // remove any previous highlights when opening
    if (open === false) {
      // restore nodes styles by clearing any 'validationStyle' flags
      setNodes((prev) =>
        (prev || []).map((n) => {
          const copy = { ...n };
          if (copy.style && copy.style.__validationHighlight) {
            // remove validation style
            const nextStyle = { ...copy.style };
            delete nextStyle.__validationHighlight;
            // remove border if we added one
            delete nextStyle.boxShadow;
            delete nextStyle.border;
            copy.style = Object.keys(nextStyle).length ? nextStyle : undefined;
          }
          return copy;
        })
      );
    }
  }, [validationResults, open, setNodes]);

  if (!open) return null;

  const severityColor = (sev) => {
    if (sev === "error") return "#ffecec";
    if (sev === "warn") return "#fff8e1";
    return "#f4f6f8";
  };

  return (
    <div
      style={{
        position: "absolute",
        right: 10,
        top: 60,
        width: 380,
        maxHeight: "72vh",
        overflowY: "auto",
        background: "white",
        border: "1px solid #ddd",
        boxShadow: "0 2px 12px rgba(0,0,0,0.12)",
        zIndex: 2500,
        padding: 12,
        borderRadius: 8,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h4 style={{ margin: 0 }}>Validation Results</h4>
        <button onClick={onClose} style={{ background: "transparent", border: "none", cursor: "pointer", fontSize: 18 }}>✕</button>
      </div>

      <div style={{ marginTop: 10 }}>
        {localIssues.length === 0 && <p style={{ margin: 0 }}>No issues found.</p>}
        {localIssues.map((it) => (
          <div
            key={it.id}
            style={{
              padding: 10,
              marginTop: 10,
              borderRadius: 8,
              background: severityColor(it.severity),
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <strong style={{ textTransform: "uppercase", fontSize: 13 }}>{it.severity}</strong>

              <div style={{ display: "flex", gap: 8 }}>
                {it.nodeIds && it.nodeIds.length > 0 && (
                  <button
                    onClick={() => {
                      // highlight nodes visually and select the first
                      setNodes((prev) =>
                        (prev || []).map((n) => {
                          if (it.nodeIds.includes(n.id)) {
                            return {
                              ...n,
                              style: {
                                ...(n.style || {}),
                                border: "2px solid #e53935",
                                boxShadow: "0 6px 14px rgba(229,57,53,0.18)",
                                __validationHighlight: true,
                              },
                            };
                          } else {
                            return n;
                          }
                        })
                      );

                      const firstId = it.nodeIds[0];
                      const node = nodes.find((x) => x.id === firstId);
                      if (node) setSelectedNode(node);
                    }}
                    style={{
                      background: "#1976d2",
                      color: "white",
                      border: "none",
                      padding: "6px 8px",
                      borderRadius: 6,
                      cursor: "pointer",
                      fontSize: 13,
                    }}
                  >
                    Highlight
                  </button>
                )}
              </div>
            </div>

            <div style={{ marginTop: 8, fontSize: 13 }}>{it.message}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ValidationPanel;
