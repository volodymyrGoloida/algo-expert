// function kadanesAlgorithm(array) {
//   let maxEndingHere = array[0];
//   for (let i = 1; i < array.length; i++) {
//     if (maxEndingHere + array[i] <= array[i]) {
//       maxEndingHere = array[i];
//     } else {
//     }
//     // maxEndingHere = Math.max(maxEndingHere + array[i], array[i], maxEndingHere);
//   }
//   return maxEndingHere;
// }

// // kadanesAlgorithm([-1000, -1000, 2, 4, -5, -6, -7, -8, -2, -100]);
// kadanesAlgorithm([3, 5, -9, 1, 3, -2, 3, 4, 7, 2, -9, 6, 3, 1, -5, 4]);

function kadanesAlgorithm(array) {
  let maxEndingHere = array[0];
  let maxSoFar = array[0];
  for (let i = 1; i < array.length; i++) {
    maxEndingHere = Math.max(maxEndingHere + array[i], array[i]);
    maxSoFar = Math.max(maxSoFar, maxEndingHere)
  }
  return maxSoFar
}

// Do not edit the line below.
exports.kadanesAlgorithm = kadanesAlgorithm;
