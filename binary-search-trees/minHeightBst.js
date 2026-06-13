class BST {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }

  insert(value) {
    if (value < this.value) {
      if (this.left === null) {
        this.left = new BST(value);
      } else {
        this.left.insert(value);
      }
    } else {
      if (this.right === null) {
        this.right = new BST(value);
      } else {
        this.right.insert(value);
      }
    }
  }
}
function minHeightBst(array) {
  const formatRightArrayRecursion = (arr, bst = null, startIdx, endIdx) => {
    if (endIdx < startIdx) {
      return bst;
    }
    const middleIndex = Math.floor((startIdx + endIdx) / 2);
    if (bst) {
      bst.insert(arr[middleIndex]);
    } else {
      bst = new BST(arr[middleIndex]);
    }
    formatRightArrayRecursion(arr, bst, startIdx, middleIndex - 1);
    formatRightArrayRecursion(arr, bst, middleIndex + 1, endIdx);
    return bst;
  };
  const bst = formatRightArrayRecursion(array, null, 0, array.length - 1);
  return bst;
}

// Do not edit the line below.
exports.minHeightBst = minHeightBst;
