const { buildBST } = require("./parseFromArrayToBSTHelper");

class BinaryTree {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

const bst1 = buildBST({
  tree: {
    nodes: [
      { id: "1", left: "2", right: "3", value: 1 },
      { id: "2", left: null, right: null, value: 2 },
      { id: "3", left: null, right: null, value: 3 },
    ],
    root: "1",
  },
});

const bst2 = buildBST({
  tree: {
    nodes: [
      { id: "4", left: "5", right: "6", value: 4 },
      { id: "5", left: "1", right: "8", value: 5 },
      { id: "6", left: null, right: null, value: 6 },
      { id: "1", left: null, right: null, value: 1 },
      { id: "8", left: null, right: null, value: 8 },
    ],
    root: "4",
  },
});
function traverseThroughTree(firstTree, secondTree) {
  if (!firstTree && !secondTree) {
    return null;
  }
  const left = traverseThroughTree(firstTree?.left, secondTree?.left);
  const right = traverseThroughTree(firstTree?.right, secondTree?.right);
  const newTree = new BinaryTree(
    (firstTree?.value || 0) + (secondTree?.value || 0)
  );
  newTree.left = left;
  newTree.right = right;
  return newTree;
}

function mergeBinaryTrees(tree1, tree2) {
  const mergedRoot = new BinaryTree((tree1.value || 0) + (tree2.value || 0));

  return traverseThroughTree(tree1, tree2, mergedRoot);
}

mergeBinaryTrees(bst1, bst2);
