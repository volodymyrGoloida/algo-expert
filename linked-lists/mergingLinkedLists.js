const {
  createLinkedListFromArray,
} = require("./parseFromArrayToLinkedListHelper");

const list = createLinkedListFromArray([1, 2, 3, 4]);
const list2 = createLinkedListFromArray([5, 3, 4]);

function mergingLinkedLists(linkedListOne, linkedListTwo) {
  const linkedListOneLength = getCountOfLinkedList(linkedListOne);
  const linkedListTwoLength = getCountOfLinkedList(linkedListTwo);

  let firstPointer;
  let secondPointer;

  if (linkedListOneLength > linkedListTwoLength) {
    let additionalCountVariable = 0;
    firstPointer = linkedListOne;
    while (firstPointer) {
      if (
        linkedListOneLength - additionalCountVariable === linkedListTwoLength &&
        !secondPointer
      ) {
        secondPointer = linkedListTwo;
      }
      if (secondPointer?.value === firstPointer?.value) {
        return secondPointer;
      }

      if (secondPointer) {
        secondPointer = secondPointer.next;
      } else {
        additionalCountVariable++;
      }
      firstPointer = firstPointer.next;
    }
  } else if (linkedListTwoLength > linkedListOneLength) {
    let additionalCountVariable = 0;
    secondPointer = linkedListTwo;
    while (secondPointer) {
      if (
        linkedListTwoLength - additionalCountVariable === linkedListOneLength &&
        !firstPointer
      ) {
        firstPointer = linkedListOne;
      }
      if (secondPointer?.value === firstPointer?.value) {
        return firstPointer;
      }

      if (firstPointer) {
        firstPointer = firstPointer.next;
      } else {
        additionalCountVariable++;
      }
      secondPointer = secondPointer.next;
    }
  } else {
    firstPointer = linkedListOne;
    secondPointer = linkedListTwo;
    while (secondPointer) {
      if (secondPointer.value === firstPointer.value) {
        return firstPointer;
      }
      secondPointer = secondPointer.next;
      firstPointer = firstPointer.next;
    }
  }

  return null;
}
function getCountOfLinkedList(linkedListHead) {
  let lengthCount = 0;
  let currentNode = linkedListHead;
  while (currentNode) {
    currentNode = currentNode.next;
    lengthCount++;
  }
  return lengthCount;
}

mergingLinkedLists(list, list2);
