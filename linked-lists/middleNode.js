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
    ],
  },
});

function middleNode(linkedList) {
  let countOfLinkedList = 1;
  let currentNode = linkedList;
  while (currentNode.next) {
    countOfLinkedList++;
    currentNode = currentNode.next;
  }
  currentNode = linkedList;
  const middleOfLinkedList =
    countOfLinkedList % 2 === 0
      ? Math.ceil(countOfLinkedList / 2) + 1
      : Math.ceil(countOfLinkedList / 2);
  let currentIdx = 1;
  while (currentNode) {
    if (currentIdx === middleOfLinkedList) {
      return currentNode;
    }
    currentIdx++;
    currentNode = currentNode.next;
  }
  return null;
}
middleNode(linkedListBuilded);
