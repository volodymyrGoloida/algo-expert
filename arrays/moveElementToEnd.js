function swapElements(array, elementOneIndex, elementTwoIndex) {
  let temp = array[elementOneIndex];
  array[elementOneIndex] = array[elementTwoIndex];
  array[elementTwoIndex] = temp;
}

function moveElementToEnd(array, toMove) {
  let maxIndexOfNotEqualEl = 0;
  let j = 1;
  let i = 0;
  while (i < array.length) {
    if (array[i] === toMove) {
      if (array[j] && array[i] !== array[j]) {
        maxIndexOfNotEqualEl = Math.max(j, maxIndexOfNotEqualEl);
      }
      if (j === array.length - 1 && maxIndexOfNotEqualEl !== 0) {
        swapElements(array, i, maxIndexOfNotEqualEl);
        i++;
        j = i + 1;
        maxIndexOfNotEqualEl = 0;
        continue;
      } else if (j === array.length - 1 && maxIndexOfNotEqualEl === 0) {
        break;
      }
      j++;
    } else {
      i++;
      if(array[j + 1]) {
        j = i + 1;
      }
    }
  }
  return array;
}
// Do not edit the line below.

// const input = {
//   // [4, 1, 3, 2, 2, 2, 2, 2] - expected response
//   array: [2, 1, 2, 2, 2, 3, 4, 2],
//   toMove: 2,
// };
const input = {
  "array": [3, 1, 2, 4, 5],
  "toMove": 3
}
// response => [4, 1, 3, 2, 2, 2, 2, 2]

console.log(moveElementToEnd(input.array, input.toMove), "moveElementToEnd");
