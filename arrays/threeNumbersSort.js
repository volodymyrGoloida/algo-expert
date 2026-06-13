function threeNumberSort(array, order) {
  const valueCounts = [0, 0, 0];
  for (const element of array) {
    const orderIdx = order.indexOf(element);
    valueCounts[orderIdx]++;
  }
  for (let idx = 0; idx < 3; idx++) {
    const value = order[idx];
    const count = valueCounts[idx];
    const valueSliced = valueCounts.slice(0, idx);
    const numElementsBefore = valueSliced.reduce((a, b) => a + b, 0);
    for (let n = 0; n < count; n++) {
      const currentIdx = numElementsBefore + n;
      array[currentIdx] = value;
    }
  }
  return array;
}
const input = {
  array: [1, 0, 0, -1, -1, 0, 1, 1],
  order: [0, 1, -1],
};

function threeNumberSort(array, order) {
  const firstValue = order[0]
  const thirdValue = order[2]
  let firstIdx = 0
  for (let idx = 0; idx < array.length; idx++) {
    if(array[idx] === firstValue) {
      swap(firstIdx, idx, array)
      firstIdx++
    }
  }

  let thirdIdx = array.length - 1
  for (let idx = array.length - 1; idx >= 0; idx--) {
    if (array[idx] === thirdValue) {
      swap(thirdIdx, idx, array)
      thirdIdx--
    }
  }
  return array
  
}

function swap(i, j, array) {
  const temp = array[j];
  array[j] = array[i]
  array[i] = temp
}

// Do not edit the line below.
exports.threeNumberSort = threeNumberSort;
function threeNumberSort(array, order) {
  const firstValue = order[0]
  const secondValue = order[1]

  let firstIdx = 0;
  let secondIdx = 0
  let thirdIdx = array.length - 1
  while (secondIdx <= thirdIdx) {
    const value = array[secondIdx]
    if (value === firstValue) {
      swap(firstIdx, secondIdx, array)
      firstIdx++
      secondIdx++
    } else if (value === secondValue) {
      secondIdx++;
    } else {
      swap(secondIdx, thirdIdx, array)
      thirdIdx -= 1
    }
  }
  return array
}

function swap(i, j, array) {
  const temp = array[j];
  array[j] = array[i]
  array[i] = temp
}

// Do not edit the line below.
exports.threeNumberSort = threeNumberSort;


threeNumberSort(input.array, input.order);
