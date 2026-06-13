const { buildBST, printBST } = require("./parseFromArrayToBSTHelper");

function evaluateExpressionTree(tree) {
  if (tree.value >= 0) {
    return tree.value;
  }
  let leftValue = evaluateExpressionTree(tree.left);
  let rightValue = evaluateExpressionTree(tree.right);
  if (tree.value === -1) {
    return leftValue - rightValue;
  } else if (tree.value === -2) {
    return leftValue - rightValue;
  } else if (tree.value === -3) {
    return Math.floor(leftValue / rightValue);
  }
  return leftValue * rightValue;
}

const tree = buildBST({
  tree: {
    nodes: [
      { id: "1", left: "9", right: "3", value: -3 },
      { id: "9", left: null, right: null, value: 9 },
      { id: "3", left: "6", right: "4", value: -2 },
      { id: "4", left: null, right: null, value: 4 },
      { id: "6", left: null, right: null, value: 6 },
    ],
    root: "1",
  },
});

console.log(printBST(tree));
const result = evaluateExpressionTree(tree, null, 0);
