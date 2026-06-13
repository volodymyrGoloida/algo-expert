function staircaseTraversal(height, maxSteps) {
  return numberOfWaysToTop(height, maxSteps);
}

function numberOfWaysToTop(height, maxSteps) {
  if (height === 0 || height === 1) {
    return 1;
  }
  let numberOfWays = 0;

  for (let step = 1; step < Math.min(maxSteps, height) + 1; step++) {
    numberOfWays += numberOfWaysToTop(height - step, maxSteps);
  }

  return numberOfWays;
}
const stairs = 5;
const maxSteps = 3;
numberOfWaysToTop(stairs, maxSteps);

function staircaseTraversal(height, maxSteps) {
  return numberOfWaysToTop(height, maxSteps, {0: 1, 1:1});
}

function numberOfWaysToTop(height, maxSteps, memoize) {
  if(height in memoize) {
    return memoize[height]
  }
  let numberOfWays = 0;
  
  for (let step = 1; step < Math.min(maxSteps, height) + 1; step++) {
    numberOfWays += numberOfWaysToTop(height - step, maxSteps, memoize)
  }

  memoize[height] = numberOfWays;
  
  return numberOfWays
}
// Do not edit the line below.
exports.staircaseTraversal = staircaseTraversal;

