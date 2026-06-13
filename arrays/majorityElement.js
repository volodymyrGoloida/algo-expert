function majorityElement(array) {
  const lengthOfArray = array.length;
  let prevEl = array[0];
  let isDuplicateCount = 1;
  
  for (let i = 1; i <= array.length; i++) {
    if (prevEl === array[i]) {
      isDuplicateCount++;
    } else {
      isDuplicateCount--;
    }
    if (isDuplicateCount === 0) {
      prevEl = array[i];
      isDuplicateCount = 1;
    }
  }
  let commonEl = prevEl;
  let commontElCount = 0;
  for (let j = 0; j < array.length; j++) {
    if (array[j] === prevEl) {
      commontElCount++;
    }
  }
  let pecentOfRepeat = commontElCount / array.length;
  return pecentOfRepeat > 0.5 ? commonEl : -1;
}

majorityElement([1, 2, 1]);
