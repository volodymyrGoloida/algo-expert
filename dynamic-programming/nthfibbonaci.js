function getNthFib(n) {
  if (n === 1) {
    return 0;
  }
  if (n === 2) {
    return 1;
  }
  let sum = 1;
  let prevSum = 0;
  let j = 0;
  for (let i = 1; i <= n - 2; i++) {
    let prevSumLocal = sum;
    sum = prevSum + sum;
    prevSum = prevSumLocal;
  }
  return sum;
}
console.log(getNthFib(6));

// Do not edit the line below.
exports.getNthFib = getNthFib;
