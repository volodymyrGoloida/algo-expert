/**
 * Definition for singly-linked list.
 */
class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

function addTwoNumbers(l1, l2) {
  const dummyHead = new ListNode(0);
  let currentNode = dummyHead;
  let carry = 0;

  // Add digit by digit so the result is not limited by JavaScript number size.
  while (l1 !== null || l2 !== null || carry !== 0) {
    const firstValue = l1 === null ? 0 : l1.val;
    const secondValue = l2 === null ? 0 : l2.val;
    const sum = firstValue + secondValue + carry;

    currentNode.next = new ListNode(sum % 10);
    currentNode = currentNode.next;
    carry = Math.floor(sum / 10);

    l1 = l1 === null ? null : l1.next;
    l2 = l2 === null ? null : l2.next;
  }

  return dummyHead.next;
}

// Do not edit the line below.
exports.ListNode = ListNode;
exports.addTwoNumbers = addTwoNumbers;
