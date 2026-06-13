// Your ListNode class:
class ListNode {
  value;
  next;
  constructor(value, next) {
    this.value = value === undefined ? 0 : value;
    this.next = next === undefined ? null : next;
  }
}

// Function to build a linked list from the given “linkedList” object
function buildLinkedList(data) {
  // 1. Extract the array of node‐descriptors and the head ID
  const nodesArr = data.linkedList.nodes;
  const headId = data.linkedList.head;

  // 2. First pass: create a Map from id → ListNode(value)
  const idToNode = new Map();
  for (const { id, value } of nodesArr) {
    idToNode.set(id, new ListNode(value, null));
  }

  // 3. Second pass: wire up the `next` pointers
  for (const { id, next } of nodesArr) {
    const currentNode = idToNode.get(id);
    if (next !== null) {
      currentNode.next = idToNode.get(next);
    } else {
      currentNode.next = null;
    }
  }

  // 4. Return the ListNode corresponding to `head`
  return idToNode.get(headId) || null;
}

const linkedListBuilded = buildLinkedList({
  linkedList: {
    head: "1",
    nodes: [
      { id: "1", next: "1-2", value: 1 },
      { id: "1-2", next: "1-3", value: 1 },
      { id: "1-3", next: "2", value: 1 },
      { id: "2", next: "3", value: 3 },
      { id: "3", next: "3-2", value: 4 },
      { id: "3-2", next: "3-3", value: 4 },
      { id: "3-2", next: "3-3", value: 4 },
      { id: "3-3", next: "4", value: 4 },
      { id: "4", next: "5", value: 5 },
      { id: "5", next: "5-2", value: 6 },
      { id: "5-2", next: null, value: 6 },
    ],
  },
});
//  1 -> 1 -> 1 -> 3 -> 4 -> 4 -> 4 -> 5 -> 6 -> 6
// 1 -> 3 -> 4 -> 5 -> 6
function removeDuplicatesFromLinkedList(linkedList) {
  let currentNode = linkedList.next;
  let nodeToBeChecked = linkedList;
  while (nodeToBeChecked.next) {
    if (nodeToBeChecked.value === currentNode.value) {
      nodeToBeChecked.next = null;
      nodeToBeChecked.next = currentNode.next;
      currentNode = nodeToBeChecked.next
      continue;
    }
    if (!currentNode.next) {
      nodeToBeChecked = nodeToBeChecked.next;;
      currentNode = nodeToBeChecked?.next;
    } else {
      currentNode = currentNode.next;
    }
  }
  return linkedList;
}
linkedListBuilded;
console.log(JSON.stringify(removeDuplicatesFromLinkedList(linkedListBuilded)));
