

function splitBinaryTree(tree) {
  let desiredSubtreeSum = getTreeSum(tree) / 2;
  
  const canBeSplit = trySubtrees(tree,desiredSubtreeSum)[1]
  return canBeSplit ? desiredSubtreeSum : 0
}

function trySubtrees(tree, desiredSubtreeSum) {
  if(!tree) {
    return [0, false]
  }
  let [leftSum,leftCanBeSplit] = trySubtrees(tree.left, desiredSubtreeSum);
  let [rightSum,rightCanBeSplit] = trySubtrees(tree.right, desiredSubtreeSum);

  let currentTreeSum = tree.value + leftSum + rightSum;
  let canBeSplit = leftCanBeSplit || rightCanBeSplit || currentTreeSum === desiredSubtreeSum;
  return [currentTreeSum, canBeSplit]
}

function getTreeSum(tree) {
  if(!tree){
    return 0
  }

  return tree.value + getTreeSum(tree.left) + getTreeSum(tree.right);
}

// Do not edit the line below.

// {
//   "tree": {
//     "nodes": [
//       {"id": "1", "left": null, "right": "2", "value": 1},
//       {"id": "2", "left": null, "right": "3", "value": 2},
//       {"id": "3", "left": null, "right": "-4", "value": 3},
//       {"id": "-4", "left": null, "right": "9", "value": -4},
//       {"id": "9", "left": null, "right": "5", "value": 9},
//       {"id": "5", "left": null, "right": "6", "value": 5},
//       {"id": "6", "left": null, "right": null, "value": 6}
//     ],
//     "root": "1"
//   }
// }