import { useMemo } from "react";
import ReactFlow, { Background, Controls } from "reactflow";
import "reactflow/dist/style.css";
import generateTree from "../utils/generateTree";

export default function TreeView({ jsonData, searchTerm }) {
  const { nodes, edges } = useMemo(() => {
    if (!jsonData) return { nodes: [], edges: [] };
    return generateTree(jsonData);
  }, [jsonData]);

  const highlightedNodes = nodes.map((node) => ({
    ...node,
    style: node.id === searchTerm ? { border: "3px solid red" } : node.style,
  }));

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <ReactFlow nodes={highlightedNodes} edges={edges} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}
