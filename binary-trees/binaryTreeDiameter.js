const { buildBST } = require("./parseFromArrayToBSTHelper");

const bst = buildBST({
  tree: {
    nodes: [
      { id: "1", left: "3", right: "2", value: 1 },
      { id: "3", left: "7", right: "4", value: 3 },
      { id: "7", left: "8", right: null, value: 7 },
      { id: "8", left: "9", right: null, value: 8 },
      { id: "9", left: null, right: null, value: 9 },
      { id: "4", left: null, right: "5", value: 4 },
      { id: "5", left: null, right: "6", value: 5 },
      { id: "6", left: null, right: null, value: 6 },
      { id: "2", left: null, right: null, value: 2 },
    ],
    root: "1",
  },
});
const bst2 = buildBST({
  tree: {
    nodes: [
      { id: "1", left: "2", right: "3", value: 1 },
      { id: "3", left: "6", right: "7", value: 3 },
      { id: "7", left: null, right: null, value: 7 },
      { id: "6", left: null, right: null, value: 6 },
      { id: "2", left: "4", right: "5", value: 2 },
      { id: "5", left: null, right: null, value: 5 },
      { id: "4", left: null, right: null, value: 4 },
    ],
    root: "1",
  },
});

class TreeInfo {
  constructor(diameter, height) {
    this.diameter = diameter;
    this.height = height;
  }
}

const getTreeInfo = (tree) => {
  if (!tree) {
    return new TreeInfo(0, 0);
  }
  const leftTreeInfo = getTreeInfo(tree.left);
  const rightTreeInfo = getTreeInfo(tree.right);

  const longestPathThroughRoot = leftTreeInfo.height + rightTreeInfo.height;
  const maxDiamaterSoFar = Math.max(
    leftTreeInfo.diameter,
    rightTreeInfo.diameter
  );
  const currentDiamater = Math.max(longestPathThroughRoot, maxDiamaterSoFar);
  const currentHeight = 1 + Math.max(leftTreeInfo.height, rightTreeInfo.height);
  return new TreeInfo(currentDiamater, currentHeight);
};

function binaryTreeDiameter(root) {
  return getTreeInfo(root).diameter;
}

binaryTreeDiameter(bst2);
