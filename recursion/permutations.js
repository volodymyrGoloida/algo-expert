// first approach
function getPermutations(array) {
  const permutations = [];
  permutationsHelper(array, [], permutations);
  return permutations;
}
function permutationsHelper(array, currentPermutation, permutations) {
  if (!array.length && currentPermutation.length) {
    permutations.push(currentPermutation);
  } else {
    for (let i = 0; i < array.length; i++) {
      const newArray = removeCertainIdxFromArray(array, i);
      const newPermutations = [...currentPermutation, array[i]];
      permutationsHelper(newArray, newPermutations, permutations);
    }
  }
}

function removeCertainIdxFromArray(arr, idxToBeRemoved) {
  return arr.filter((_, idx) => idx !== idxToBeRemoved);
}

getPermutations([1, 2, 3]);
// Do not edit the line below.
// exports.getPermutations = getPermutations;

// very interesting shit here second approach
// function getPermutations(array) {
//   const permutations = [];
//   permutationsHelper(0, array, permutations);
//   return permutations

// }
// function permutationsHelper(i, array, permutations) {
//   if (i === array.length - 1) {
//     permutations.push([...array]);
//   } else {
//     for (let j = i; j < array.length; j++) {
//       swap(array, i, j)
//       permutationsHelper(i + 1, array, permutations)
//       swap(array, i, j)
//     }
//   }
// }

// function swap(arr, i ,j ) {
//   const temp = arr[i];
//   arr[i] = arr[j]
//   arr[j] = temp;

// }

// // Do not edit the line below.
// exports.getPermutations = getPermutations;
