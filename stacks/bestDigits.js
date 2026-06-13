function bestDigits(number, numDigits) {
  let i = 0;

  const stack = [];
  while (numDigits !== 0) {
    const num = parseInt(number[i]);
    if (stack.length === 0) {
      stack.push(num);
    }
    // while (stack.length !== 0) {
    if (num > stack[stack.length - 1]) {
      stack.pop();
      stack.push(num);
    } else {
      stack.push(num);
    }
    // }

    i++;
  }
  return stack.join("");
}
const input = {
  numDigits: 2,
  number: "648239",
};
bestDigits(input.number, input.numDigits);
