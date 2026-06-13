function spiralTraverse(array) {
  const result = [];
  let startRow = 0;
  let endRow = array.length - 1;
  let startCol = 0;
  let endCol = array[0].length - 1;
  // startRow endRow and startCol with endCol are created in order to move down spirally.

  while (startRow <= endRow && startCol <= endCol) {
    // It is meant for generation first items in arr
    for (let col = startCol; col < endCol + 1; col++) {
      result.push(array[startRow][col]);
    }
    // It is meant for generation first items in arr but by row
    for (let row = startRow + 1; row < endRow + 1; row++) {
      result.push(array[row][endCol]);
    }
    // it is when we go from end of arr (bottom flow)
    for (let col = endCol - 1; col > startCol; col--) {
      if (startRow === endRow) break;
      result.push(array[endRow][col]);
    }
    // and this is when we go from bottom to up( in rows)
    for (let row = endRow; row > startRow; row--) {
      if (startCol === endCol) break;
      result.push(array[row][startCol]);
    }
    // decrease the amount of
    startRow++;
    endRow--;
    startCol++;
    endCol--;
  }
  return result;
}

const spiralFill = (array, startRow, endRow, startCol, endCol, results) => {
  if (startRow > startRow || startCol > endCol) {
    return;
  }
  for (let col = startCol; col <= endCol; col++) {
    results.push(array[startRow][col]);
  }
  for (let row = startRow + 1; row <= endRow; row++) {
    results.push(array[row][endCol]);
  }
  for (let col = endCol - 1; col >= startCol; col--) {
    if (startRow === endRow) break;
    results.push(array[endRow][col]);
  }
  for (let row = endRow - 1; row >= startRow + 1; row--) {
    if (startCol === endCol) break;
    results.push(array[row][startCol]);
  }
  spiralFill(
    array,
    startRow + 1,
    endRow - 1,
    startCol + 1,
    endCol - 1,
    results
  );
};
function spiralTraverseRecursive(array) {
  const result = [];

  spiralFill(array, 0, array.length - 1, 0, array[0].length - 1, result);
  return result;
}

spiralTraverseRecursive([[1, 3, 2, 5, 4, 7, 6]]);
