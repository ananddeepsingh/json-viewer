import { useMemo, useEffect } from "react";
import ReactFlow, {
  Background,
  Controls,
  useReactFlow,
  ReactFlowProvider,
} from "reactflow";
import "reactflow/dist/style.css";
import generateTree from "../utils/generateTree";

function TreeContent({ jsonData, searchTerm, theme }) {
  const { setCenter } = useReactFlow();
  const { nodes, edges } = useMemo(() => {
    if (!jsonData) return { nodes: [], edges: [] };
    return generateTree(jsonData, null, "$", 0, "", theme);
  }, [jsonData, theme]);

  const highlightedNodes = nodes.map((node) => ({
    ...node,
    style: {
      ...node.style,
      border: node.id === searchTerm ? "3px solid red" : node.style.border,
    },
  }));

  useEffect(() => {
    if (!searchTerm) return;
    const match = nodes.find((n) => n.id === searchTerm);
    if (match) {
      setCenter(match.position.x, match.position.y, {
        zoom: 1.5,
        duration: 800,
      });
    }
  }, [searchTerm, nodes, setCenter]);

  if (!jsonData)
    return (
      <div style={{ padding: "1rem" }}>Paste JSON and click Visualize.</div>
    );

  return (
    <ReactFlow nodes={highlightedNodes} edges={edges} fitView>
      <Background color={theme === "dark" ? "#444" : "#ddd"} />
      <Controls />
    </ReactFlow>
  );
}

export default function TreeView({ jsonData, searchTerm, theme }) {
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <ReactFlowProvider>
        <TreeContent
          jsonData={jsonData}
          searchTerm={searchTerm}
          theme={theme}
        />
      </ReactFlowProvider>
    </div>
  );
}
