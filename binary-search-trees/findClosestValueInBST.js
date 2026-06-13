function findClosestValueInBst2(tree, target) {
  return findClosestValueInBstHelper(tree, target, -Infinity);
}

function findClosestValueInBstHelper(tree, target, closest) {
  if (!tree) {
    return closest;
  }
  const minValueOfClosest = Math.abs(target - closest);
  const tempMinValue = Math.abs(target - tree.value);
  if (minValueOfClosest > tempMinValue) {
    closest = tree.value;
  }
  if (target < tree.value) {
    return findClosestValueInBstHelper(tree.left, target, closest);
  } else if (target > tree.value) {
    return findClosestValueInBstHelper(tree.right, target, closest);
  } else {
    return closest;
  }
}

function findClosestValueInBst(tree, target) {
  let minValueOfDiff = -Infinity;
  let currentTarget = tree.value;
  let currentNode = tree;
  while (true) {
    let tempMinValueOfDiff = Math.abs(currentNode.value - target);
    if (tempMinValueOfDiff > minValueOfDiff) {
      minValueOfDiff = tempMinValueOfDiff;
      currentTarget = currentNode.value;
    }
    if (target > currentNode.value) {
      currentNode = currentNode.right;
    } else if (target < currentNode.value) {
      currentNode = currentNode.left;
    } else {
      return currentNode;
    }
    if (!currentNode.left || !currentNode.right) {
      break;
    }
  }
  return currentTarget;
}

// This is the class of the input tree. Do not edit.
class BST {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

const input = {
  tree: {
    nodes: [
      { id: "10", left: "5", right: "15", value: 10 },
      { id: "15", left: "13", right: "22", value: 15 }, // left of 10, value 15
      { id: "22", left: null, right: null, value: 22 }, // right of 10
      { id: "13", left: null, right: "14", value: 13 }, // left of 15, value 13
      { id: "14", left: null, right: null, value: 14 },
      { id: "5", left: "2", right: "5-2", value: 5 },
      { id: "5-2", left: null, right: null, value: 5 },
      { id: "2", left: "1", right: null, value: 2 },
      { id: "1", left: null, right: null, value: 1 },
    ],
    root: "10",
  },
  target: 12,
};
