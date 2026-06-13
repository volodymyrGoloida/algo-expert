const input = {
  width: 2,
  height: 3,
};
function numberOfWaysToTraverseGraph(width, height) {
  const array2D = [];
  for (let i = 1; i <= height; i++) {
    const row = [];
    for (let j = 1; j <= width; j++) {
      row.push(j);
    }
    array2D.push(row);
  }

  for (let i = 0; i < array2D.length; i++) {
    const row = array2D[i];
    for (let j = 0; j < row.length; j++) {
      const col = row[j];
      if (array2D?.[i - 1]?.[j - 1]) {
        array2D[i][j] = array2D[i - 1][j] + array2D[i][j - 1];
      } else {
        array2D[i][j] = 1;
      }
    }
  }

  return array2D[height - 1][width - 1];
}
numberOfWaysToTraverseGraph(input.width, input.height);

// Do not edit the line below.
exports.numberOfWaysToTraverseGraph = numberOfWaysToTraverseGraph;

function numberOfWaysToTraverseGraphFirstApproach(width, height) {
  return numberOfWaysToTraverseGraphHelper(width, height, 0);
}

const numberOfWaysToTraverseGraphHelper = (width, height) => {
  if (width === 1 || height === 1) {
    return 1;
  }
  let numberOfWaysToReachRowAbove = numberOfWaysToTraverseGraphHelper(
    height - 1,
    width
  );

  let numberOfWaysToReachColBefore = numberOfWaysToTraverseGraphHelper(
    height,
    width - 1
  );

  return numberOfWaysToReachColBefore + numberOfWaysToReachRowAbove;
};

numberOfWaysToTraverseGraphFirstApproach(input.width, input.height);
