function staircaseTraversal(height, maxSteps) {
  const waysToTop = new Array(height + 1).fill(0);
  waysToTop[0] = 1;
  waysToTop[1] = 1;

  for (let currentHeight = 2; currentHeight < height + 1; currentHeight++) {
    let step = 1;
    while (step <= maxSteps && step <= currentHeight) {
      let previousHeightResult = waysToTop[currentHeight - step];
      waysToTop[currentHeight] =
        waysToTop[currentHeight] + previousHeightResult;
      step++;
    }
  }

  return waysToTop[height];
}

// Do not edit the line below.
exports.staircaseTraversal = staircaseTraversal;

staircaseTraversal(5, 3);
