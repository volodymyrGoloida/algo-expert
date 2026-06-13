function nextGreaterElement(array) {
  const result = Array(array.length).fill(-1);
  const stack = [];

  // Walk the circular array twice; unresolved indexes stay on the stack until
  // we find a larger value to their right.
  for (let idx = 0; idx < array.length * 2; idx++) {
    const circularIdx = idx % array.length;

    while (
      stack.length > 0 &&
      array[stack[stack.length - 1]] < array[circularIdx]
    ) {
      const top = stack.pop();
      result[top] = array[circularIdx];
    }

    if (idx < array.length) {
      stack.push(circularIdx);
    }
  }

  return result;
}

// Do not edit the line below.
exports.nextGreaterElement = nextGreaterElement;
