class GraphNode {
  constructor(id, value = id) {
    this.id = id;
    this.value = value;
    this.name = value;
    this.children = [];
  }

  addChild(name) {
    this.children.push(new GraphNode(name));
    return this;
  }

  depthFirstSearch(array) {
    this.depthFirstSearchHelper(this, array);
    return array;
  }
  depthFirstSearchHelper(node, finalArray) {
    finalArray.push(node.name);
    if (node.children.length === 0) {
      return;
    }
    //riverSizes
    node.children.forEach((childrenNode) =>
      this.depthFirstSearchHelper(childrenNode, finalArray),
    );
  }

  breadthFirstSearch(array) {
    const queue = [this];

    while (queue.length > 0) {
      const currentNode = queue.shift();
      array.push(currentNode.name);
      currentNode.children.forEach((child) => {
        queue.push(child);
      });
    }
    return array;
  }
}

function buildGraph(data) {
  if (!data || !data.graph || !data.graph.nodes || !data.graph.startNode) {
    return null;
  }

  const { nodes, startNode } = data.graph;
  const nodeMap = new Map();

  nodes.forEach((node) => {
    nodeMap.set(node.id, new GraphNode(node.id, node.value));
  });

  nodes.forEach((node) => {
    const currentNode = nodeMap.get(node.id);
    currentNode.children = (node.children || [])
      .map((childId) => nodeMap.get(childId))
      .filter(Boolean);
  });

  return nodeMap.get(startNode) || null;
}

function printGraph(node, indent = "", visited = new Set()) {
  if (!node) {
    return;
  }

  const cycleSuffix = visited.has(node.id) ? " (visited)" : "";
  console.log(`${indent}${node.value}${cycleSuffix}`);

  if (visited.has(node.id)) {
    return;
  }

  visited.add(node.id);

  node.children.forEach((child) => {
    printGraph(child, `${indent}  `, visited);
  });
}

const input = {
  graph: {
    nodes: [
      { children: ["B", "C", "D"], id: "A", value: "A" },
      { children: ["E", "F"], id: "B", value: "B" },
      { children: [], id: "C", value: "C" },
      { children: ["G", "H"], id: "D", value: "D" },
      { children: [], id: "E", value: "E" },
      { children: ["I", "J"], id: "F", value: "F" },
      { children: ["K"], id: "G", value: "G" },
      { children: [], id: "H", value: "H" },
      { children: [], id: "I", value: "I" },
      { children: [], id: "J", value: "J" },
      { children: [], id: "K", value: "K" },
    ],
    startNode: "A",
  },
};

const defaultGraph = buildGraph(input);

console.log(defaultGraph.breadthFirstSearch([]));

module.exports = {
  GraphNode,
  buildGraph,
  printGraph,
  defaultGraph,
};
