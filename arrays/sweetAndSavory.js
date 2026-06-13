function sweetAndSavory(dishes, target) {
  const sweetDishes = dishes.filter((dish) => dish < 0).sort((a, b) => b - a);
  const savoryDishes = dishes.filter((dish) => dish > 0).sort((a, b) => a - b);

  let sweetIdx = 0;
  let savoryIdx = 0;
  let bestPair = [0, 0];
  let bestDifference = Infinity;

  // Move the pointer that can bring the sum closer without exceeding target.
  while (sweetIdx < sweetDishes.length && savoryIdx < savoryDishes.length) {
    const currentSum = sweetDishes[sweetIdx] + savoryDishes[savoryIdx];

    if (currentSum <= target) {
      const currentDifference = target - currentSum;
      if (currentDifference < bestDifference) {
        bestDifference = currentDifference;
        bestPair = [sweetDishes[sweetIdx], savoryDishes[savoryIdx]];
      }
      savoryIdx++;
    } else {
      sweetIdx++;
    }
  }

  return bestPair;
}

// Do not edit the line below.
exports.sweetAndSavory = sweetAndSavory;
