const findAbsoluteBetweenTwoNumbers = (num1, num2) => {
  if ((num1 < 0 && num2 < 0) || (num1 > 0 && num2 > 0)) {
    return Math.abs(num1 > 0 ? num2 - num1 : num2 - num1);
  } else if (num1 < 0) {
    return Math.abs(num1) + num2;
  } else if (num2 < 0) {
    return Math.abs(num2) + num1;
  } else {
    return num2 + num1;
  }
};

function smallestDifference(arrayOne, arrayTwo) {
  const sortedArray1 = arrayOne.sort((a, b) => a - b);
  const sortedArray2 = arrayTwo.sort((a, b) => a - b);
  let i = 0;
  let j = 0;
  const lengthOfTheArray = Math.max(sortedArray2.length, sortedArray1.length);
  let minOfClosestToZero = Infinity;
  let arrayToReturn = [];
  while (j < lengthOfTheArray) {
    let tempMinOfClosestToZero = findAbsoluteBetweenTwoNumbers(
      sortedArray1[i],
      sortedArray2[j]
    );
    minOfClosestToZero = Math.min(minOfClosestToZero, tempMinOfClosestToZero);
    if (minOfClosestToZero === tempMinOfClosestToZero) {
      arrayToReturn = [sortedArray1[i], sortedArray2[j]];
    }

    if (i === sortedArray1.length - 1) {
      j++;
      i = 0;
      continue;
    }
    i++;
  }
  return arrayToReturn;
}
const arrays = {
  arrayOne: [10, 1000, 9124, 2142, 59, 24, 596, 591, 124, -123],
  arrayTwo: [-1441, -124, -25, 1014, 1500, 660, 410, 245, 530],
};

console.log(smallestDifference(arrays.arrayOne, arrays.arrayTwo));
