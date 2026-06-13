// this and next one are their solutions
function minimumPassesOfMatrix(matrix) {
  const passes = convertNegatives(matrix);
  return !containsNegative(matrix) ? passes - 1 : -1;
}


function convertNegatives(matrix) {
  let currentPassQueue = getAllPositivePositions(matrix)

  let passes = 0;
  let nextPassesQueue = [];

  while (currentPassQueue.length > 0) {
    const [currentR,currentC] = currentPassQueue.shift()
    findAdjacentValuesAndFlip(currentR,currentC, matrix, nextPassesQueue);

    if(currentPassQueue.length === 0) {
      passes++;
      currentPassQueue = [...nextPassesQueue];
      nextPassesQueue = []
    }
  }

  return passes
}



function findAdjacentValuesAndFlip(
  currentR,
  currentC,
  matrix,
  nextPassesQueue,
) {

    if (currentR - 1 >= 0 && matrix[currentR - 1][currentC] < 0) {
      matrix[currentR - 1][currentC] = Math.abs(matrix[currentR - 1][currentC]);
      nextPassesQueue.push([currentR - 1, currentC]);
    }
    if (currentC - 1 >= 0 && matrix[currentR][currentC - 1] < 0) {
      matrix[currentR][currentC - 1] = Math.abs(matrix[currentR][currentC - 1]);
      nextPassesQueue.push([currentR, currentC - 1]);
    }
    if (
      currentC + 1 < matrix[currentR].length &&
      matrix[currentR][currentC + 1] < 0
    ) {
      matrix[currentR][currentC + 1] = Math.abs(matrix[currentR][currentC + 1]);
      nextPassesQueue.push([currentR, currentC + 1]);
    }
    if (currentR + 1 < matrix.length && matrix[currentR + 1][currentC] < 0) {
      matrix[currentR + 1][currentC] = Math.abs(matrix[currentR + 1][currentC]);
      nextPassesQueue.push([currentR + 1, currentC]);
    }
  
}

function getAllPositivePositions(matrix) {
  const positivePositions = [];

  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length; col++) {
      const value = matrix[row][col]
      if(value > 0) {
        positivePositions.push([row,col])
      }
    } 
  }
  return positivePositions
}

function containsNegative(matrix) {
  for (let row of matrix) {
    for (let value of row) {
      if(value < 0) {
        return true
      }
    }
  }
  return false
}

exports.minimumPassesOfMatrix = minimumPassesOfMatrix;


// almost mine solution, it was wroking issue was with the conditions
function minimumPassesOfMatrix(matrix) {
  const passes = convertNegatives(matrix);
  return !containsNegative(matrix) ? passes - 1 : -1;
}


function convertNegatives(matrix) {
  let currentPassQueue = getAllPositivePositions(matrix)

  let passes = 0;
  let nextPassesQueue = [];

  while (currentPassQueue.length > 0) {
    const [currentR,currentC] = currentPassQueue.shift()
    findAdjacentValuesAndFlip(currentR,currentC, matrix, nextPassesQueue);

    if(currentPassQueue.length === 0) {
      passes++;
      currentPassQueue = [...nextPassesQueue];
      nextPassesQueue = []
    }
  }

  return passes
}



function findAdjacentValuesAndFlip(
  currentR,
  currentC,
  matrix,
  nextPassesQueue,
) {

    if (currentR - 1 >= 0 && matrix[currentR - 1][currentC] < 0) {
      matrix[currentR - 1][currentC] = Math.abs(matrix[currentR - 1][currentC]);
      nextPassesQueue.push([currentR - 1, currentC]);
    }
    if (currentC - 1 >= 0 && matrix[currentR][currentC - 1] < 0) {
      matrix[currentR][currentC - 1] = Math.abs(matrix[currentR][currentC - 1]);
      nextPassesQueue.push([currentR, currentC - 1]);
    }
    if (
      currentC + 1 < matrix[currentR].length &&
      matrix[currentR][currentC + 1] < 0
    ) {
      matrix[currentR][currentC + 1] = Math.abs(matrix[currentR][currentC + 1]);
      nextPassesQueue.push([currentR, currentC + 1]);
    }
    if (currentR + 1 < matrix.length && matrix[currentR + 1][currentC] < 0) {
      matrix[currentR + 1][currentC] = Math.abs(matrix[currentR + 1][currentC]);
      nextPassesQueue.push([currentR + 1, currentC]);
    }
  
}

function getAllPositivePositions(matrix) {
  const positivePositions = [];

  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length; col++) {
      const value = matrix[row][col]
      if(value > 0) {
        positivePositions.push([row,col])
      }
    } 
  }
  return positivePositions
}

function containsNegative(matrix) {
  for (let row of matrix) {
    for (let value of row) {
      if(value < 0) {
        return true
      }
    }
  }
  return false
}

exports.minimumPassesOfMatrix = minimumPassesOfMatrix;


// this is more efficient but globally doesn't change that much
function minimumPassesOfMatrix(matrix) {
  const passes = convertNegatives(matrix);
  return !containsNegative(matrix) ? passes - 1 : -1;
}


function convertNegatives(matrix) {
  let currentPassQueue = getAllPositivePositions(matrix)

  let passes = 0;
  let nextPassesQueue = [];

  while (currentPassQueue.length > 0) {
    const [currentR,currentC] = currentPassQueue.shift()
    findAdjacentValuesAndFlip(currentR,currentC, matrix, nextPassesQueue);

    if(currentPassQueue.length === 0) {
      passes++;
      currentPassQueue = [...nextPassesQueue];
      nextPassesQueue = []
    }
  }

  return passes
}



function findAdjacentValuesAndFlip(
  currentR,
  currentC,
  matrix,
  nextPassesQueue,
) {

    if (currentR - 1 >= 0 && matrix[currentR - 1][currentC] < 0) {
      matrix[currentR - 1][currentC] = Math.abs(matrix[currentR - 1][currentC]);
      nextPassesQueue.push([currentR - 1, currentC]);
    }
    if (currentC - 1 >= 0 && matrix[currentR][currentC - 1] < 0) {
      matrix[currentR][currentC - 1] = Math.abs(matrix[currentR][currentC - 1]);
      nextPassesQueue.push([currentR, currentC - 1]);
    }
    if (
      currentC + 1 < matrix[currentR].length &&
      matrix[currentR][currentC + 1] < 0
    ) {
      matrix[currentR][currentC + 1] = Math.abs(matrix[currentR][currentC + 1]);
      nextPassesQueue.push([currentR, currentC + 1]);
    }
    if (currentR + 1 < matrix.length && matrix[currentR + 1][currentC] < 0) {
      matrix[currentR + 1][currentC] = Math.abs(matrix[currentR + 1][currentC]);
      nextPassesQueue.push([currentR + 1, currentC]);
    }
  
}

function getAllPositivePositions(matrix) {
  const positivePositions = [];

  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length; col++) {
      const value = matrix[row][col]
      if(value > 0) {
        positivePositions.push([row,col])
      }
    } 
  }
  return positivePositions
}

function containsNegative(matrix) {
  for (let row of matrix) {
    for (let value of row) {
      if(value < 0) {
        return true
      }
    }
  }
  return false
}

exports.minimumPassesOfMatrix = minimumPassesOfMatrix;




const input2 = {
  matrix: [
    [1, 0, 0, -2, -3],
    [-4, -5, -6, -2, -1],
    [0, 0, 0, 0, -1],
    [1, 2, 3, 0, -2],
  ],
};
minimumPassesOfMatrix(input2.matrix);
