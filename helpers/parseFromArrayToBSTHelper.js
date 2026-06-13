class TreeNode {
  constructor(id, value) {
    this.id = id;
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

function buildBST(data) {
  if (!data || !data.tree || !data.tree.nodes || !data.tree.root) return null;

  const { nodes, root } = data.tree;

  // Step 1: Create a map of id → TreeNode instances
  const nodeMap = new Map();
  nodes.forEach((node) => {
    nodeMap.set(node.id, new TreeNode(node.id, node.value));
  });

  // Step 2: Link nodes based on left and right references
  nodes.forEach((node) => {
    const currentNode = nodeMap.get(node.id);
    if (node.left) currentNode.left = nodeMap.get(node.left);
    if (node.right) currentNode.right = nodeMap.get(node.right);
  });

  // Step 3: Return the root node
  return nodeMap.get(root);
}

// Sample Input
const input = {
  tree: {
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
  },
};

// Build the tree
const root = buildBST(input);

// Function to print the tree structure
function printTree(node, prefix = "", isLeft = true) {
  if (!node) return;

  console.log(prefix + (isLeft ? "├── " : "└── ") + node.value);

  const newPrefix = prefix + (isLeft ? "│   " : "    ");
  if (node.left || node.right) {
    printTree(node.left, newPrefix, true);
    printTree(node.right, newPrefix, false);
  }
}

// Print the Tree Structure
// printTree(root);

const defaultBSTTree = buildBST(input);

// Function to Print BST in Tree Structure
function printBST(node, prefix = "", isLeft = true) {
  if (node === null) return;

  console.log(prefix + (isLeft ? "├── " : "└── ") + node.value);

  const newPrefix = prefix + (isLeft ? "│   " : "    ");

  if (node.left || node.right) {
    printBST(node.left, newPrefix, true);
    printBST(node.right, newPrefix, false);
  }
}

// Print BST

module.exports = {
  buildBST,
  printBST,
  defaultBSTTree,
};
