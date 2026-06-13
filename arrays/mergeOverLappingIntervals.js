function mergeOverlappingIntervals(array) {
  const sortedIntervals = array.sort((a, b) => a[0] - b[0]);
  const mergedIntervals = [];
  let currentInterval = sortedIntervals[0];
  mergedIntervals.push(currentInterval);

  // Intervals sorted by start only need to be compared with the latest merged
  // interval.
  for (const nextInterval of sortedIntervals) {
    const [, currentEnd] = currentInterval;
    const [nextStart, nextEnd] = nextInterval;

    if (currentEnd >= nextStart) {
      currentInterval[1] = Math.max(currentEnd, nextEnd);
    } else {
      currentInterval = nextInterval;
      mergedIntervals.push(currentInterval);
    }
  }

  return mergedIntervals;
}

// Do not edit the line below.
exports.mergeOverlappingIntervals = mergeOverlappingIntervals;
