const { buildBST } = require("./parseFromArrayToBSTHelper");

const bst = buildBST({
  tree: {
    nodes: [
      { id: "1", left: "2", right: "3", value: 1 },
      { id: "2", left: null, right: null, value: 2 },
    ],
    root: "1",
  },
});
const bstModified = buildBST({
  tree: {
    nodes: [
      { id: "1", left: "2", right: "3", value: 1 },
      { id: "2", left: "4", right: "5", value: 2 },
      { id: "3", left: "6", right: null, value: 3 },
      { id: "4", left: null, right: null, value: 4 },
      { id: "5", left: null, right: null, value: 5 },
      { id: "6", left: null, right: null, value: 6 },
    ],
    root: "1",
  },
});

function invertBinaryTree(tree) {
  if (!tree) {
    return tree;
  }
  const root = tree;
  invertBinaryTree(root?.left);
  invertBinaryTree(root?.right);
  const tempVariable = root.left;
  root.left = root.right;
  root.right = tempVariable;
  return tree;
}

function invertBinaryTreeIterative(tree) {
  const queue = [tree];
  while (queue.length > 0) {
    let node = queue.shift();
    const tempLeft = node?.left;
    node.left = node?.right;
    node.right = tempLeft;
    node?.left && queue.push(node?.left);
    node?.right && queue.push(node.right);
  }
  return tree;
}
const bst1 = invertBinaryTreeIterative(bstModified);
const bst2 = invertBinaryTree(bst);
console.log(bst2, bst);
