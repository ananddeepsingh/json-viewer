let yOffset = 0;

export default function generateTree(
  data,
  parentId = null,
  path = "$",
  depth = 0,
  keyName = ""
) {
  const id = path;
  const isObject = typeof data === "object" && data !== null;
  const isArray = Array.isArray(data);
  const isPrimitive = !isObject && !isArray;

  const color = isObject ? "skyBlue" : isArray ? "lightGreen" : "lightRed";

  let label = "";
  if (path === "$") {
    label = "root";
  } else if (isPrimitive) {
    label = `${keyName}: ${JSON.stringify(data)}`;
  } else if (isArray) {
    label = `${keyName || "(array)"} [${data.length}]`;
  } else {
    label = keyName || "(object)";
  }

  const node = {
    id,
    data: { label },
    position: { x: depth * 250, y: yOffset * 80 },
    style: {
      backgroundColor: color,
      padding: 10,
      borderRadius: 6,
      color: "#000",
      fontSize: 12,
      border: "1px solid #888",
      minWidth: 140,
      textAlign: "center",
    },
  };

  const nodes = [node];
  const edges = [];
  yOffset += 1;

  if (isObject || isArray) {
    const keys = isArray ? data.map((_, i) => i) : Object.keys(data);

    keys.forEach((key) => {
      const childPath = isArray ? `${path}[${key}]` : `${path}.${key}`;
      const childKey = isArray ? `[${key}]` : key;

      const { nodes: childNodes, edges: childEdges } = generateTree(
        data[key],
        id,
        childPath,
        depth + 1,
        childKey
      );

      nodes.push(...childNodes);
      edges.push({ id: `${id}-${childPath}`, source: id, target: childPath });
      edges.push(...childEdges);
    });
  }

  if (depth === 0) {
    yOffset = 0;
  }

  return { nodes, edges };
}
