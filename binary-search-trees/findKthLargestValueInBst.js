const { buildBST, printBST } = require("./parseFromArrayToBSTHelper");

function findKthLargestValueInBstSolutionOne(tree, k) {
  const arr = [];
  function inOrderTraverse(tree, array) {
    if (tree !== null) {
      inOrderTraverse(tree.left, array);
      array.push(tree.value);
      inOrderTraverse(tree.right, array);
    }
    return array;
  }
  const traversedInOrder = inOrderTraverse(tree, arr).reverse();
  return traversedInOrder[k - 1];
}

// function findKthLargestValueInBst(tree, k) {
//   let keepedTrackK = 0;
//   let lastValue = 0;
//   function reverseInOrderTraverse(tree) {
//     if (!tree.right || !tree.left) {
//       return;
//     }
//     if (keepedTrackK === k) {
//       return tree.value;
//     }

//     reverseInOrderTraverse(tree.right);

//     if (tree !== null) {
//       reverseInOrderTraverse(tree.left);
//     }
//   }

//   return reverseInOrderTraverse(tree);
// }

function findKthLargestValueInBst(tree, k) {
  const treeInfo = {
    numberOfNodesVisited: 0,
    latestVisitedNodeValue: -1,
  };
  function reverseInOrderTraverse(tree, k, treeInfo) {
    if (tree === null || tree.numberOfNodesVisited < k) {
      return;
    }
    reverseInOrderTraverse(tree.right, k, treeInfo);
    if (treeInfo.numberOfNodesVisited < k) {
      treeInfo.numberOfNodesVisited++;
      treeInfo.latestVisitedNodeValue = tree.value;
      reverseInOrderTraverse(tree.left, k, treeInfo);
    }
  }

  return reverseInOrderTraverse(tree, k, treeInfo);
}

const bst = buildBST({
  tree: {
    nodes: [
      { id: "15", left: "5", right: "20", value: 15 },
      { id: "20", left: "17", right: "22", value: 20 },
      { id: "21", left: null, right: null, value: 21 },
      { id: "22", left: "21", right: null, value: 22 },
      { id: "17", left: null, right: null, value: 17 },
      { id: "5", left: "2", right: "5-2", value: 5 },
      { id: "5-2", left: null, right: null, value: 5 },
      { id: "2", left: "1", right: "3", value: 2 },
      { id: "3", left: null, right: null, value: 3 },
      { id: "1", left: null, right: null, value: 1 },
    ],
    root: "15",
  },
  k: 3,
});

printBST(bst);

findKthLargestValueInBst(bst, 3);
