// [5,8,2,9,5,6,3]
//  i j
//  5 8
//  j i
function bubbleSort(array) {
  let counter = 0; // Tracks how many times we've gone through the array
  let isSorted = false; // Flag to check if the array is sorted

  while (!isSorted) {
    // Keep going until no swaps are needed
    isSorted = true; // Assume it's sorted; we'll change this if we make any swaps

    // Go through the array, but skip the part we know is already sorted
    for (let i = 0; i < array.length - 1 - counter; i++) {
      // If the current item is bigger than the next one, swap them
      if (array[i] > array[i + 1]) {
        // Save the values to swap
        const swap = array[i];
        const swap2 = array[i + 1];

        // Do the swap
        array[i + 1] = swap;
        array[i] = swap2;

        // Because we had to swap, it's not sorted yet
        isSorted = false;
      }
    }

    // After each full pass, the largest number is in the right place
    counter++; // So we don’t need to check that part again
  }

  return array; // All sorted!
}


function bubbleSortSimplified(array) {
  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < array.length - 1; j++) {
      if (array[j] > array[j + 1]) {
        // Swap using a temporary variable
        let temp = array[j];
        array[j] = array[j + 1];
        array[j + 1] = temp;
      }
    }
  }
  return array;
}


console.log(bubbleSort([5, 2, 8, 9, 5, 6, 3]));
