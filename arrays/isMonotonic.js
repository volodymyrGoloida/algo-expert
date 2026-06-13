const MONOTONIC_ENUM = {
  NON_DECREASING: "non-decreasing",
  NON_INCREASING: "non-increasing",
  NON_INCREASING_OR_DECREASING: "non-increase-or-decrease",
};

const getMonotonicSequenceOfArray = (array) => {
  let firstElement = 0;
  let secondElement = 1;
  while (secondElement <= array.length) {
    if (array[firstElement] < array[secondElement]) {
      return MONOTONIC_ENUM.NON_DECREASING;
    } else if (array[firstElement] > array[secondElement]) {
      return MONOTONIC_ENUM.NON_INCREASING;
    } else if (array[firstElement] === array[secondElement]) {
      if (secondElement === array.length - 1) {
        return MONOTONIC_ENUM.NON_INCREASING_OR_DECREASING;
      }
      firstElement++;
      secondElement++;
    }
  }
};

function isMonotonic(array) {
  if (array.length === 0 || array.length === 1) {
    return true;
  }
  const monotonicSequenceOfArray = getMonotonicSequenceOfArray(array);
  if (
    monotonicSequenceOfArray === MONOTONIC_ENUM.NON_INCREASING_OR_DECREASING
  ) {
    return true;
  }
  let i = 0;
  let j = 1;
  let isLastIteration;
  while (j <= array.length) {
    isLastIteration = j === array.length - 1;
    switch (monotonicSequenceOfArray) {
      case MONOTONIC_ENUM.NON_DECREASING:
        if (array[i] > array[j]) {
          return false;
        } else if (isLastIteration) {
          return true;
        }
        break;
      case MONOTONIC_ENUM.NON_INCREASING:
        if (array[i] < array[j]) {
          return false;
        } else if (isLastIteration) {
          return true;
        }
        break;
    }
    i++;
    j++;
  }
}

const input = {
  //   array: [-1, -5, -10, -1100, -1100, -1101, -1102, -9001],
  array: [-1, -1, -1, -1, -1, -1, -1, -1],
};

console.log(isMonotonic(input.array), "isMonotonic");
