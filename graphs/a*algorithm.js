class Node {
  constructor(row, col, value) {
    this.row = row;
    this.col = col;
    this.value = value;
    this.id = `${row}-${col}`;
    // G score
    this.distanceFromStart = Infinity;
    // F score
    this.estimatedDistanceToEnd = Infinity;
    //
    this.cameFrom = null;
  }
}

function aStarAlgorithm(startRow, startCol, endRow, endCol, graph) {
  const nodes = initializeNodes(graph);
  const startNode = nodes[startRow][startCol];
  const endNode = nodes[endRow][endCol];
  startNode.distanceFromStart = 0;
  startNode.estimatedDistanceToEnd = calculateManhattanDistance(
    startNode,
    endNode,
  );

  const nodesToVisit = new MinHeap([startNode]);
  while (!nodesToVisit.isEmpty()) {
    const currentMinDistanceNode = nodesToVisit.remove();
    if (currentMinDistanceNode === endNode) {
      break;
    }
    const neighbors = getNeighboringNodes(currentMinDistanceNode, nodes);
    for (let neighbor of neighbors) {
      if (!neighbor || neighbor.value === 1) {
        continue;
      }

      const tentativeDistanceToNeighbor =
        currentMinDistanceNode.distanceFromStart + 1;
      if (tentativeDistanceToNeighbor >= neighbor.distanceFromStart) {
        continue;
      }
      neighbor.cameFrom = currentMinDistanceNode;
      neighbor.distanceFromStart = tentativeDistanceToNeighbor;
      neighbor.estimatedDistanceToEnd =
        tentativeDistanceToNeighbor +
        calculateManhattanDistance(neighbor, endNode);

      if (!nodesToVisit.containsNode(neighbor)) {
        nodesToVisit.insert(neighbor);
      } else {
        nodesToVisit.update(neighbor);
      }
    }
  }
  return reconstructPath(endNode);
}

function reconstructPath(endNode) {
  if (endNode.cameFrom === null) {
    return [];
  }
  let currentNode = endNode;
  const path = [];
  while (currentNode !== null) {
    path.push([currentNode.row, currentNode.col]);
    currentNode = currentNode.cameFrom;
  }
  path.reverse();
  return path;
}

function getNeighboringNodes(node, nodes) {
  const neighbors = [];

  const numRows = nodes.length;
  const numCols = nodes[0].length;

  const { row, col } = node;

  if (row < numRows - 1) {
    // down}
    neighbors.push(nodes[row + 1][col]);
  }

  if (row > 0) {
    // up
    neighbors.push(nodes[row - 1][col]);
  }

  if (col < numCols - 1) {
    // right
    neighbors.push(nodes[row][col + 1]);
  }

  if (col > 0) {
    neighbors.push(nodes[row][col - 1]);
  }
  return neighbors;
}

function calculateManhattanDistance(currentNode, endNode) {
  const { row: currentRow, col: currentCol } = currentNode;
  const { row: endRow, col: endCol } = endNode;
  return Math.abs(currentRow - endRow) + Math.abs(currentCol - endCol);
}

function initializeNodes(graph) {
  let nodes = [];
  for (const [i, row] of graph.entries()) {
    nodes.push([]);
    for (let [j, value] of row.entries()) {
      const node = new Node(i, j, value);
      nodes[i].push(node);
    }
  }

  return nodes;
}

// Do not edit the class below except for the buildHeap,
// siftDown, siftUp, peek, remove, and insert methods.
// Feel free to add new properties and methods to the class.
class MinHeap {
  constructor(array) {
    this.nodePositionsInHeap = array.reduce((obj, node, i) => {
      obj[node.id] = i;
      return obj;
    }, {});
    this.heap = this.buildHeap(array);
  }

  isEmpty() {
    return this.heap.length === 0;
  }
  // O(n) time | O(1) space
  buildHeap(array) {
    const firstParentIdx = Math.floor((array.length - 2) / 2);

    for (let currentIdx = firstParentIdx; currentIdx >= 0; currentIdx--) {
      this.siftDown(currentIdx, array.length - 1, array);
    }

    return array;
  }

  // O(log(n)) time | O(1) space
  siftDown(currentIdx, endIdx, heap) {
    let childOneIdx = currentIdx * 2 + 1;

    while (childOneIdx <= endIdx) {
      const childTwoIdx =
        currentIdx * 2 + 2 <= endIdx ? currentIdx * 2 + 2 : -1;

      let idxToSwap;

      if (
        childTwoIdx !== -1 &&
        heap[childTwoIdx].estimatedDistanceToEnd <
          heap[childOneIdx].estimatedDistanceToEnd
      ) {
        idxToSwap = childTwoIdx;
      } else {
        idxToSwap = childOneIdx;
      }

      if (
        heap[idxToSwap].estimatedDistanceToEnd <
        heap[currentIdx].estimatedDistanceToEnd
      ) {
        this.swap(currentIdx, idxToSwap, heap);
        currentIdx = idxToSwap;
        childOneIdx = currentIdx * 2 + 1;
      } else {
        return;
      }
    }
  }

  // O(log(n)) time | O(1) space
  siftUp(currentIdx, heap) {
    let parentIdx = Math.floor((currentIdx - 1) / 2);

    while (
      currentIdx > 0 &&
      heap[currentIdx].estimatedDistanceToEnd <
        heap[parentIdx].estimatedDistanceToEnd
    ) {
      this.swap(currentIdx, parentIdx, heap);
      currentIdx = parentIdx;
      parentIdx = Math.floor((currentIdx - 1) / 2);
    }
  }

  // O(log(n)) time | O(1) space
  remove() {
    this.swap(0, this.heap.length - 1, this.heap);
    const node = this.heap.pop();
    delete this.nodePositionsInHeap[node.id];
    this.siftDown(0, this.heap.length - 1, this.heap);
    return node;
  }

  // O(log(n)) time | O(1) space
  insert(node) {
    this.heap.push(node);
    this.nodePositionsInHeap[node.id] = this.heap.length - 1;
    this.siftUp(this.heap.length - 1, this.heap);
  }

  swap(i, j, heap) {
    this.nodePositionsInHeap[this.heap[i].id] = j;
    this.nodePositionsInHeap[this.heap[j].id] = i;
    const temp = heap[j];
    heap[j] = heap[i];
    heap[i] = temp;
  }

  containsNode(node) {
    return node.id in this.nodePositionsInHeap;
  }

  update(node) {
    this.siftUp(this.nodePositionsInHeap[node.id], this.heap);
  }
}

// Do not edit the line below.
exports.aStarAlgorithm = aStarAlgorithm;
