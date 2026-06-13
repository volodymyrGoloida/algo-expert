function cycleInGraph(edges) {
  const numberOfNodes = edges.length;
  const visited = Array(edges.length).fill(false);
  const currentlyInStack = Array(edges.length).fill(false);

  for (let node = 0; node < numberOfNodes; node++) {
    if (visited[node]) {
      continue;
    }
    const containsCycle = isNodeInCycle(edges, node, visited, currentlyInStack);
    if (containsCycle) {
      return containsCycle;
    }
  }

  return false;
}
function isNodeInCycle(edges, node, visited, currentlyInStack) {
  visited[node] = true;
  currentlyInStack[node] = true;
  const neighbors = edges[node];
  for (const neigbor of neighbors) {
    if (!visited[neigbor]) {
      const containsCycle = isNodeInCycle(
        edges,
        neigbor,
        visited,
        currentlyInStack,
      );
      if (containsCycle) {
        return true;
      }
    } else if (currentlyInStack[neigbor]) {
      return true;
    }
  }
  currentlyInStack[node] = false;
  return false;
}

cycleInGraph([[1, 3], [2, 3, 4], [0], [], [2, 5], []]);

// Do not edit the line below.
exports.cycleInGraph = cycleInGraph;

const [WHITE, GREY, BLACK] = [0, 1, 2];
function cycleInGraphApproach2(edges) {
  const numberOfNodes = edges.length;
  const colors = new Array(numberOfNodes).fill(WHITE);
  for (let node = 0; node < numberOfNodes; node++) {
    if (colors[node] !== WHITE) {
      continue;
    }

    const containsCycle = traverseAndColorNodes(node, edges, colors);
    if (containsCycle) {
      return true;
    }
  }
  return false;
}

function traverseAndColorNodes(node, edges, colors) {
  colors[node] = GREY;
  const neighbors = edges[node];
  for (const neighbor of neighbors) {
    const neighborColor = colors[neighbor];
    if (neighborColor === GREY) {
      return true;
    }
    if (neighborColor !== WHITE) {
      continue;
    }
    const containsCycle = traverseAndColorNodes(neighbor, edges, colors);
    if (containsCycle) {
      return true;
    }
  }
  colors[node] = BLACK;
  return false;
}

