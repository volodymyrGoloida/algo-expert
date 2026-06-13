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
      { id: "1", left: "2", right: "2-2", value: 1 },
      { id: "2", left: "3", right: "3-2", value: 2 },
      { id: "2-2", left: null, right: null, value: 2 },
      { id: "3", left: null, right: null, value: 3 },
      { id: "3-2", left: null, right: null, value: 3 },
    ],
    root: "1",
  },
});

const goThroughTree = (treeLeft, treeRight) => {
  if ((treeLeft && !treeRight) || (treeRight && !treeLeft)) {
    return false;
  }
  if (!treeLeft && !treeRight) {
    return true;
  }
  const treeResultLeft = goThroughTree(treeLeft?.left, treeRight?.right);
  const treeResultRight = goThroughTree(treeLeft?.right, treeRight?.left);
  return (
    treeLeft?.value === treeRight?.value && treeResultLeft === treeResultRight
  );
};

function symmetricalTree(tree) {
  if (!tree.left && !tree.right) {
    return true;
  }
  return goThroughTree(tree.left, tree.right);
}

symmetricalTree(bst1);
