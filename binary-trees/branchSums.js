const {
  printBST,
  defaultBSTTree,
  buildBST,
} = require("./parseFromArrayToBSTHelper");

class BinaryTree {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

// printBST(defaultBSTTree);

// function branchSums2(root) {
//   const result = [];
//   let currentNode = root;

//   let tempSum = 0;
//   const iteratedItems = {
//     [root.value]: root,
//   };
//   const temporaryIteratedArray = [root];

//   const goUpInTree = () => {
//     const currentNodePopped = temporaryIteratedArray.pop();
//     currentNode = temporaryIteratedArray[temporaryIteratedArray.length - 1];
//     tempSum -= currentNodePopped.value;
//     return currentNodePopped;
//   };
//   let currentIterationOfRoot = 0;
//   while (currentIterationOfRoot !== 3) {
//     if (
//       (currentNode.right && iteratedItems[currentNode.right.value]) ||
//       (currentNode.left && iteratedItems[currentNode.left.value])
//     ) {
//       goUpInTree();
//     } else {
//       tempSum += currentNode.value;
//     }

//     if (currentNode.value === root.value) {
//       currentIterationOfRoot++;
//     }

//     if (!currentNode.left && !currentNode.right) {
//       result.push(tempSum);
//       goUpInTree();
//       if (currentNode.value === root.value) {
//         currentIterationOfRoot++;
//       }
//     }
//     if (currentNode.left && !iteratedItems[currentNode.left.value]) {
//       currentNode = currentNode.left;
//       iteratedItems[currentNode.value] = currentNode;
//       temporaryIteratedArray.push(currentNode);
//     } else if (currentNode.right && !iteratedItems[currentNode.right.value]) {
//       currentNode = currentNode.right;
//       iteratedItems[currentNode.value] = currentNode;
//       temporaryIteratedArray.push(currentNode);
//     } else {
//       // if root and no more (right nodes) I guess, go back.
//       continue;
//     }
//   }
//   return result;
// }

const calculateBranchSums = (node, runningSum, sums) => {
  if (!node) {
    return;
  }
  let newRunningSum = runningSum + node.value;
  if (!node.left && !node.right) {
    sums.push(newRunningSum);
    return;
  }
  calculateBranchSums(node.left, newRunningSum, sums);
  calculateBranchSums(node.right, newRunningSum, sums);
};

const branchSums = () => {
  const sums = [];
  calculateBranchSums(root, 0, sums);
  return sums;
};
const input = {
  nodes: [
    { id: "0", left: "1", right: null, value: 0 },
    { id: "1", left: "10", right: null, value: 1 },
    { id: "10", left: "100", right: null, value: 10 },
    { id: "100", left: null, right: null, value: 100 },
  ],
  root: "0",
};
const inputToRightSide = {
  nodes: [
    { id: "0", left: null, right: "1", value: 0 },
    { id: "1", left: null, right: "10", value: 1 },
    { id: "10", left: null, right: "100", value: 10 },
    { id: "100", left: null, right: null, value: 100 },
  ],
  root: "0",
};
const input2 = {
  nodes: [
    { id: "0", left: "9", right: "1", value: 0 },
    { id: "9", left: null, right: null, value: 9 },
    { id: "1", left: "15", right: "10", value: 1 },
    { id: "15", left: null, right: null, value: 15 },
    { id: "10", left: "100", right: "200", value: 10 },
    { id: "100", left: null, right: null, value: 100 },
    { id: "200", left: null, right: null, value: 200 },
  ],
  root: "0",
};

const mainExample = {
  tree: {
    nodes: [
      { id: "1", left: "2", right: "3", value: 1 },
      { id: "2", left: "4", right: "5", value: 2 },
      { id: "3", left: "6", right: "7", value: 3 },
      { id: "4", left: "8", right: "9", value: 4 },
      { id: "5", left: "10", right: null, value: 5 },
      { id: "6", left: null, right: null, value: 6 },
      { id: "7", left: null, right: null, value: 7 },
      { id: "8", left: null, right: null, value: 8 },
      { id: "9", left: null, right: null, value: 9 },
      { id: "10", left: null, right: null, value: 10 },
    ],
    root: "1",
  },
};

const anotherTree = buildBST(mainExample);
const anotherTree2 = buildBST(input2);
console.log(branchSums(defaultBSTTree));
// Do not edit the lines below.
exports.BinaryTree = BinaryTree;
exports.branchSums = branchSums;
