function selectionSort(array) {
  let currentIdxOfSortedSublist = 0;
  while (currentIdxOfSortedSublist < array.length - 1) {
    let smallestIdx = currentIdxOfSortedSublist;
    for (let i = currentIdxOfSortedSublist + 1; i < array.length; i++) {
      if (array[smallestIdx] > array[i]) {
        smallestIdx = i;
      }
    }
    swap(currentIdxOfSortedSublist, smallestIdx, array);
    currentIdxOfSortedSublist++;
  }
  return array;
}
function swap(i, j, array) {
  const swap = array[i];
  const swap2 = array[j];
  array[j] = swap;
  array[i] = swap2;
}
selectionSort([8, 5, 2, 9, 5, 6, 3]);
