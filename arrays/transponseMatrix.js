function transposeMatrix(matrix) {
  const transposed = [];

  // Each original column becomes a row in the transposed matrix.
  for (let col = 0; col < matrix[0].length; col++) {
    const newRow = [];
    for (let row = 0; row < matrix.length; row++) {
      newRow.push(matrix[row][col]);
    }
    transposed.push(newRow);
  }

  return transposed;
}

// Do not edit the line below.
exports.transposeMatrix = transposeMatrix;
