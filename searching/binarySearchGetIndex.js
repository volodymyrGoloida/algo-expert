function binarySearch(array, target) {
  let left = 0;
  let right = array.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const current = array[mid];
    if (current < target) {
      left = mid + 1;
      continue;
    } else if (current > target) {
      right = mid - 1;
      continue;
    } else if (current === target) {
      return mid; // 🎯 Return the index
    }
  }

  return -1; // Not found
}
function binarySearchRecursionr(array, target) {
  const binarySearchHelper = (arr, target, left, right) => {
    if (left > right) {
      return -1;
    }
    let middle = Math.floor((left + right) / 2);
    const currentValue = arr[middle];
    if (target === currentValue) {
      return middle;
    } else if (target < currentValue) {
      return binarySearchHelper(arr, target, left, middle - 1);
    } else if (target > currentValue) {
      return binarySearchHelper(arr, target, middle + 1, right);
    }
  };
  return binarySearchHelper(array, target, 0, array.length - 1);
}

// const input = {
//   array: [0, 1, 21, 33, 45, 45, 61, 71, 72, 73],
//   target: 33,
// };
const input = {
  array: [0, 1, 21, 33, 45, 45, 61, 71, 72, 73],
  target: 61,
};

binarySearchRecursionr(input.array, input.target);
