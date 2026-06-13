// This is an input class. Do not edit.
class BST {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

function reconstructBst(preOrderTraversalValues) {
  return reconstructBstFromRange(preOrderTraversalValues, 0, preOrderTraversalValues.length);
}

function reconstructBstFromRange(values, startIdx, endIdx) {
  if (startIdx >= endIdx) {
    return null;
  }

  const currentValue = values[startIdx];
  let rightSubtreeIdx = endIdx;

  // In preorder, all left-subtree values appear before the first value greater
  // than or equal to the root.
  for (let idx = startIdx + 1; idx < endIdx; idx++) {
    if (values[idx] >= currentValue) {
      rightSubtreeIdx = idx;
      break;
    }
  }

  const leftSubtree = reconstructBstFromRange(values, startIdx + 1, rightSubtreeIdx);
  const rightSubtree = reconstructBstFromRange(values, rightSubtreeIdx, endIdx);
  return new BST(currentValue, leftSubtree, rightSubtree);
}

// Do not edit the line below.
exports.BST = BST;
exports.reconstructBst = reconstructBst;
