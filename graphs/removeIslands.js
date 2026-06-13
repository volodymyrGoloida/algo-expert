function removeIslands(matrix) {
  const onesConnectedToBorder = matrix.map((row) => row.map((r) => false));
  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length; col++) {
      const rowIsBorder = row === 0 || row === matrix.length - 1;
      const colIsBorder = col === 0 || col == matrix[row].length - 1;
      const isBorder = rowIsBorder || colIsBorder;
      if (!isBorder) {
        continue;
      }
      if (matrix[row][col] !== 1) {
        continue;
      }
      console.log("err is here");
      findOnesConnectedToBorder(matrix, row, col, onesConnectedToBorder);
    }
  }
  for (let row = 1; row < matrix.length - 1; row++) {
    for (let col = 1; col < matrix[row].length - 1; col++) {
      if (onesConnectedToBorder[row][col]) {
        continue;
      }
      matrix[row][col] = 0;
    }
  }

  return [];
}
function findOnesConnectedToBorder(
  matrix,
  startRow,
  startCol,
  onesConnectedToBorder,
) {
  const stack = [[startRow, startCol]];
  while (stack.length > 0) {
    console.log("we get here");
    const [currentRow, currentCol] = stack.pop();

    console.log(
      onesConnectedToBorder,
      matrix,
      onesConnectedToBorder.length === matrix.length,
      onesConnectedToBorder[1].length === matrix[1].length,
    );
    const alreadyVisited = onesConnectedToBorder[currentRow][currentCol];
    if (alreadyVisited[currentRow][currentCol]) {
      continue;
    }
    onesConnectedToBorder[currentRow][currentCol] = true;
    const neighbors = getNeighbors(matrix, currentRow, currentCol);

    for (const neighbor of neighbors) {
      const [row, col] = neighbor;
      if (matrix[row][col] !== 1) {
        continue;
      }
      stack.push(neighbor);
    }
  }
}

function getNeighbors(matrix, row, col) {
  const neigbors = [];
  const numRows = matrix.length;
  const numCols = matrix[row].length;
  console.log("we dont get here");
  if (row - 1 >= 0) {
    // UP
    neigbors.push([row - 1, col]);
  }
  if (row + 1 < numRows) {
    // DOWN
    neigbors.push([row + 1, col]);
  }
  if (col - 1 > 0) {
    // LEFT
    neigbors.push([row, col - 1]);
  }
  if (col + 1 < numCols) {
    //RIGHT
    neigbors.push([row, col + 1]);
  }

  return neigbors;
}
removeIslands([
  [1, 0, 0, 0, 0, 0],
  [0, 1, 0, 1, 1, 1],
  [0, 0, 1, 0, 1, 0],
  [1, 1, 0, 0, 1, 0],
  [1, 0, 1, 1, 0, 0],
  [1, 0, 0, 0, 0, 1],
]);

// Do not edit the line below.
exports.removeIslands = removeIslands;
