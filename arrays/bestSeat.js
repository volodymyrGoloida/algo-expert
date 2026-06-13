function bestSeat(seats) {
  let leftPointer = 0;
  let maxSpace = 0;
  let bestSeat = -1;

  // Each pair of occupied seats defines one empty segment. The best seat is
  // the middle of the longest segment, so one linear pass is enough.
  while (leftPointer < seats.length) {
    let rightPointer = leftPointer + 1;
    while (rightPointer < seats.length && seats[rightPointer] === 0) {
      rightPointer += 1;
    }

    const availableSpace = rightPointer - leftPointer - 1;
    if (availableSpace > maxSpace) {
      bestSeat = Math.floor((leftPointer + rightPointer) / 2);
      maxSpace = availableSpace;
    }

    leftPointer = rightPointer;
  }

  return bestSeat;
}

// Do not edit the line below.
exports.bestSeat = bestSeat;
