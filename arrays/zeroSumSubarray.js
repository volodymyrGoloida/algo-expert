
function zeroSumSubarray(nums) {
  const mapOfSums = {};
  let currentSum = 0;
  for (let i = 0; i < nums.length; i++) {
    currentSum += nums[i];
    // if there's any duplicate it means 
    // that sum that was before at some point
    // became zero
    if(mapOfSums[currentSum] || currentSum === 0) {
      return true
    }
    mapOfSums[currentSum] = true
  }
  return false;
}

// Do not edit the line below.
exports.zeroSumSubarray = zeroSumSubarray;
// doesnt work but at least tried
function zeroSumSubarrayBullshit(nums) {
  let sumOfAll = nums.reduce((accum, el) => accum + el, 0);

  let pointer = 0;
  while (pointer < nums.length) {
    sumOfAll += nums[pointer];
    if (sumOfAll === 0) {
      return true;
    }
    pointer++;
  }

  return false;
}

// zeroSumSubarray([
//   -8, -22, 104, 73, -120, 53, 22, 20, 25, -12, 1, 14, -90, 13, -22,
// ]);
