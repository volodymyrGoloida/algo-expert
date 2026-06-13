function riverSizes(matrix) {
  const sizes = [];
  const visited = matrix.map((row) => row.map((r) => false));

  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length; col++) {
      if (visited[row][col]) {
        continue;
      }
      traverseNode(row, col, matrix, visited, sizes);
    }
  }
  return sizes;
}

function traverseNode(row, col, matrix, visited, sizes) {
  let currentRiverSize = 0;
  const nodesToExploreStack = [[row, col]];

  // depth first search 
  while (nodesToExploreStack.length > 0) {
    const currentNode = nodesToExploreStack.pop();
    const row = currentNode[0];
    const col = currentNode[1];

    if (visited[row][col]) {
      continue;
    }

    visited[row][col] = true;

    if (matrix[row][col] === 0) {
      continue;
    }

    currentRiverSize++;

    const unvisitedNeighbors = getUnvisitedNeighbors(row, col, matrix, visited);

    for (let i = 0; i < unvisitedNeighbors.length; i++) {
      const neighbor = unvisitedNeighbors[i];
      nodesToExploreStack.push(neighbor);
    }
  }

  if (currentRiverSize > 0) {
    sizes.push(currentRiverSize);
  }
}

function getUnvisitedNeighbors(row, col, matrix, visited) {
  const unvisitedNeighbors = [];
  const aboveElement = row - 1;
  const belowElement = row + 1;
  const leftElement = col - 1;
  const rightElement = col + 1;

  if (row > 0 && !visited[aboveElement][col]) {
    unvisitedNeighbors.push([aboveElement, col]);
  }
  if (row < matrix.length - 1 && !visited[belowElement][col]) {
    unvisitedNeighbors.push([belowElement, col]);
  }
  if (col > 0 && !visited[row][leftElement]) {
    unvisitedNeighbors.push([row, leftElement]);
  }
  if (col < matrix[0].length - 1 && !visited[row][rightElement]) {
    unvisitedNeighbors.push([row, rightElement]);
  }

  return unvisitedNeighbors;
}

// Do not edit the line below.
exports.riverSizes = riverSizes;
