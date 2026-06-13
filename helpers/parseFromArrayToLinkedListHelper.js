class ListNode {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

function createLinkedListFromArray(values) {
  if (!Array.isArray(values)) {
    throw new TypeError("Expected an array of values.");
  }

  if (values.length === 0) return null;

  const head = new ListNode(values[0]);
  let currentNode = head;

  for (let index = 1; index < values.length; index++) {
    currentNode.next = new ListNode(values[index]);
    currentNode = currentNode.next;
  }

  return head;
}

const defaultLinkedList = createLinkedListFromArray([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);

module.exports = {
  ListNode,
  createLinkedListFromArray,
  defaultLinkedList,
};
