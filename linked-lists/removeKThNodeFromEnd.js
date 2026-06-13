const {
  createLinkedListFromArray,
} = require("./parseFromArrayToLinkedListHelper");

const list = createLinkedListFromArray([1, 2, 3, 4, 5, 6, 7, 8, 9]);
function removeKthNodeFromEnd(head, k) {
  let countOfElementsInLinkedList = 0;

  let currentNode = head;
  while (currentNode) {
    currentNode = currentNode.next;
    countOfElementsInLinkedList++;
  }
  // here we will get always element before deleted one
  let elementWeAreLookingFor = countOfElementsInLinkedList - k;
  if (elementWeAreLookingFor === 0) {
    removeHead(head);
    return;
  }
  let elementBeforeOneWeLookingFor = elementWeAreLookingFor - 1;
  let pointer = 0;
  let currentNodeToBeDeleted = head;
  while (pointer <= elementBeforeOneWeLookingFor && currentNodeToBeDeleted) {
    if (pointer === elementBeforeOneWeLookingFor) {
      removeElementFromLL(currentNodeToBeDeleted);
      break;
    }
    currentNodeToBeDeleted = currentNodeToBeDeleted.next;
    pointer++;
  }
}

function removeElementFromLL(elementBeforeDeletedOne) {
  const elementToBeDeleted = elementBeforeDeletedOne.next;
  elementBeforeDeletedOne.next = elementToBeDeleted.next;
  elementToBeDeleted.value = null;
  elementToBeDeleted.next = null;
}

function removeHead(head) {
  const headNext = head.next;
  head.value = headNext.value;
  head.next = headNext.next;
}

removeKthNodeFromEnd(list, 9);
