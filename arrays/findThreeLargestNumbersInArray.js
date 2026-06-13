function findThreeLargestNumbers(array) {
  const arrOfMaximumValues = [];

  let i = 0;
  let j = 1;
  let greatestValue = array[i];
  let idxOfCurrGreatestValueInOriginalArr = i;

  while (arrOfMaximumValues.length !== 3) {
    greatestValue = Math.max(greatestValue, array[j]);
    idxOfCurrGreatestValueInOriginalArr =
      greatestValue !== array[j] ? idxOfCurrGreatestValueInOriginalArr : j;
    if (j === array.length - 1) {
      arrOfMaximumValues.push(greatestValue);
      array[idxOfCurrGreatestValueInOriginalArr] = -Infinity;
      i = 0;
      j = 1;
      greatestValue = array[i];
      idxOfCurrGreatestValueInOriginalArr = i;

      continue;
    }
    j++;
  }
  return arrOfMaximumValues.sort((a, b) => b - a);
}
0 + 9
 5 + 9 / 2
console.log(
  findThreeLargestNumbers([141, 1, 17, -7, -17, -27, 18, 541, 8, 7, 7])
);
// [18,141,541]
