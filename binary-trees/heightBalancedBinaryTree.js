const { buildBST } = require("./parseFromArrayToBSTHelper");

const bst = buildBST({
  tree: {
    nodes: [
      { id: "1", left: "2", right: "3", value: 1 },
      { id: "2", left: "4", right: "5", value: 2 },
      { id: "3", left: null, right: "6", value: 3 },
      { id: "4", left: null, right: null, value: 4 },
      { id: "5", left: "7", right: "8", value: 5 },
      { id: "6", left: null, right: null, value: 6 },
      { id: "7", left: null, right: null, value: 7 },
      { id: "8", left: null, right: null, value: 8 },
    ],
    root: "1",
  },
});

const bst2 = buildBST({
  tree: {
    nodes: [
      { id: "1", left: "2", right: "3", value: 1 },
      { id: "2", left: "4", right: "5", value: 2 },
      { id: "3", left: null, right: "6", value: 3 },
      { id: "4", left: null, right: null, value: 4 },
      { id: "5", left: "7", right: "8", value: 5 },
      { id: "6", left: "9", right: "10", value: 6 },
      { id: "9", left: null, right: null, value: 9 },
      { id: "10", left: null, right: null, value: 10 },
      { id: "7", left: null, right: null, value: 7 },
      { id: "8", left: null, right: null, value: 8 },
    ],
    root: "1",
  },
});

function heightBalancedBinaryTree(tree) {
  return (
    getDepthForEachBranch(tree.left, 0) &&
    getDepthForEachBranch(tree.right, 0)
  );
}

function getDepthForEachBranch(tree, depth = 0) {
  if (!tree) {
    return depth;
  }
  const leftDepth = getDepthForEachBranch(tree.left, depth);
  depth++;
  const rightDepth = getDepthForEachBranch(tree.right, depth);
  return 1 >= Math.abs(leftDepth - rightDepth);
}

const res = heightBalancedBinaryTree(bst2);
res;
