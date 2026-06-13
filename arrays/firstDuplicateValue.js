function firstDuplicateValue(array) {
  // So what do I miss here?
  // I need
  const duplicateCount = {};
  let firstDuplicateInteger;
  for (let i = 0; i < array.length; i++) {
    firstDuplicateInteger = array[i];
    if (
      duplicateCount[firstDuplicateInteger] &&
      !duplicateCount[firstDuplicateInteger].idxSecond
    ) {
      duplicateCount[firstDuplicateInteger].idxSecond = i;
    }

    if (!duplicateCount[firstDuplicateInteger]) {
      duplicateCount[firstDuplicateInteger] = {
        idxFirst: i,
        idxSecond: null,
      };
    }
  }
  const values = Object.entries(duplicateCount).filter(([number, info]) => {
    return !!info.idxSecond;
  });

  let minNumberInfoIdx;

  for (let i = 0; i < values.length; i++) {
    const [_number, { idxSecond }] = values[i];
    const isSecondIdxAppearedQuicker =
      values?.[minNumberInfoIdx]?.[1].idxSecond > idxSecond;
    if (minNumberInfoIdx !== 0 && !minNumberInfoIdx) {
      minNumberInfoIdx = i;
    } else if (isSecondIdxAppearedQuicker) {
      minNumberInfoIdx = i;
    }
  }

  return +values[minNumberInfoIdx][0];
}

function firstDuplicateValue2(array) {
    let currentDuplicateInfo;
    let previousDuplucateInfo;
  for (let i = 1; i < array.length; i++) {
    if(!previousDuplucateInfo && !currentDuplicateInfo){
        previousDuplucateInfo = {}
    } else {
        
    }
     
  }
}

console.log(firstDuplicateValue([4, 7, 9, 7, 1, 3, 2, 3, 1, 12, 12, 5]));
// console.log(firstDuplicateValue([2, 1, 5, 3, 3, 2, 4]));
// console.log(firstDuplicateValue([2, 1, 5, 2, 3, 3, 4]))
