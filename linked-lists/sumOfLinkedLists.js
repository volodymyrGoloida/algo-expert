const {
  createLinkedListFromArray,
} = require("./parseFromArrayToLinkedListHelper");

const list = createLinkedListFromArray([9,9,9]);
const list2 = createLinkedListFromArray([1,1,1]);

class LinkedList {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}


function sumOfLinkedLists(linkedListOne, linkedListTwo) {
  let currentNodeFirst = linkedListOne;
  let currentNodeSecond = linkedListTwo;
  let dummyPointer = new LinkedList(0);
  let carry = 0;
  let currentNode = dummyPointer;
  while (currentNodeSecond || currentNodeFirst || carry !== 0) {
    let firstValue = currentNodeFirst?.value || 0;
    let secondValue = currentNodeSecond?.value || 0;
    let result = firstValue + secondValue + carry;


    // how much should be left after seeing how much we've spent
    const newValue = result % 10;
    const newNode = new LinkedList(newValue);
    
    currentNode.next = newNode;
    currentNode = newNode;

    // how much we should get to next number
    carry = Math.floor(result / 10);
    currentNodeFirst = currentNodeFirst?.next;
    currentNodeSecond = currentNodeSecond?.next;

   

  }
  return dummyPointer.next;
}





sumOfLinkedLists(list, list2);
