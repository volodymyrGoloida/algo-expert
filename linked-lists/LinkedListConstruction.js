// This is an input class. Do not edit.
class Node {
  constructor(value) {
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

// Feel free to add new properties and methods to the class.
class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  setHead(node) {
    if (this.head === null) {
      this.head = node;
      this.tail = node;
      return;
    }
    this.insertBefore(this.head, node);
  }

  setTail(node) {
    if (this.tail === null) {
      this.head = node;
      this.tail = node;
      return;
    }
    this.insertAfter(this.tail, node);
  }

  insertBefore(node, nodeToInsert) {
    if (nodeToInsert === this.tail && nodeToInsert === this.head) {
      return;
    }
    this.remove(nodeToInsert);

    nodeToInsert.prev = node.prev;
    nodeToInsert.next = node;

    if (node === this.head) {
      this.head = nodeToInsert;
    } else {
      node.prev.next = nodeToInsert;
    }
    node.prev = nodeToInsert;
  }

  insertAfter(node, nodeToInsert) {
    if (nodeToInsert === this.tail && nodeToInsert === this.head) {
      return;
    }

    // Detach the node first so moving an existing node keeps list links valid.
    this.remove(nodeToInsert);

    nodeToInsert.next = node.next;
    nodeToInsert.prev = node;

    if (node === this.tail) {
      this.tail = nodeToInsert;
    } else {
      node.next.prev = nodeToInsert;
    }
    node.next = nodeToInsert;
  }

  insertAtPosition(position, nodeToInsert) {
    if (position === 1) {
      this.setHead(nodeToInsert);
      return;
    }
    let currentNode = this.head;
    let currentPosition = 1;
    while (currentNode !== null) {
      if (currentPosition === position) {
        this.insertBefore(currentNode, nodeToInsert);
        break;
      }
      if (currentNode === this.tail) {
        this.setTail(nodeToInsert);
      }
      currentNode = currentNode.next;
      currentPosition++;
    }
  }

  removeNodesWithValue(value) {
    let currentNode = this.head;
    while (currentNode) {
      let nodeToRemove = currentNode;
      currentNode = currentNode.next;
      if (nodeToRemove.value === value) {
        this.remove(nodeToRemove);
      }
    }
  }

  remove(node) {
    if (node === this.head) {
      this.head = this.head?.next;
    }
    if (node === this.tail) {
      this.tail = this.tail?.prev;
    }

    const prevNodeOfRemovalOne = node.prev;
    const nextNodeOfRemovalOne = node.next;
    if (prevNodeOfRemovalOne !== null) {
      prevNodeOfRemovalOne.next = nextNodeOfRemovalOne;
    }
    if (nextNodeOfRemovalOne !== null) {
      nextNodeOfRemovalOne.prev = prevNodeOfRemovalOne;
    }
    node.next = null;
    node.prev = null;
  }

  containsNodeWithValue(value) {
    let currentNode = this.head;
    while (currentNode !== null) {
      if (currentNode.value === value) {
        return true;
      }
      currentNode = currentNode?.next;
    }
    return false;
  }
}

// Do not edit the lines below.
exports.Node = Node;
exports.DoublyLinkedList = DoublyLinkedList;
