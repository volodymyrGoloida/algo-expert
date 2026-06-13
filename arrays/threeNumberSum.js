function threeNumberSum(array, targetSum) {
  const result = [];
  const sortedArray = array.sort((a, b) => a - b);
  for (let i = 0; i < sortedArray.length; i++) {
    let temporaryCurrentSum = sortedArray[i];
    let leftPointer = i + 1;
    let rightPointer = sortedArray.length - 1;

    while (leftPointer < rightPointer) {
      const rightElement = sortedArray[rightPointer];
      const leftElement = sortedArray[leftPointer];
      temporaryCurrentSum += leftElement + rightElement;
      if (temporaryCurrentSum === targetSum) {
        result.push([array[i], leftElement, rightElement]);
        temporaryCurrentSum -= leftElement + rightElement;
        leftPointer++
        rightPointer--
      } else if (temporaryCurrentSum < targetSum) {
        temporaryCurrentSum -= leftElement + rightElement;
        leftPointer++;
      } else if (temporaryCurrentSum > targetSum) {
        temporaryCurrentSum -= leftElement + rightElement;
        rightPointer--;
      }
    }
  }
  return result;
}
console.log(threeNumberSum([-8, -6, 1, 2, 3, 5, 6, 12], 0));
// Do not edit the line below.
