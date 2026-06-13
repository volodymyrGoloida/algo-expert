[5, 2, [7, -1]];
// [5, 2, [7, -1], 3, [6, [-13, 8], 4]];
// 5 + 2 + 2 * (7 - 1) + 3 + 2 * (6 + 3 * (-13 + 8) + 4)
// я знаю що від перестановки доданків сума не змінюється
// я пробігаюсь перший раз і получаю суму та що не нестед
// я знаю що є максимальна nested це є 3
// я знаю що це повинно займати: o(n) - time complexity; o(d) - space complexity. де d - max depth of the nested arr
[7, -1], [6, [-13, 8], 4];
function productSum(array) {
  let sum = 0;
  const productSumHelper = (el, someSum, nested = 0) => {
    // I need to go to the lowest el, do the multiply and then next operations
    if (Array.isArray(el)) {
      nested++;
      someSum +=
        nested *
        el.reduce(
          (accum, nextEl) => accum + productSumHelper(nextEl, someSum, nested),
          0
        );
      return someSum;
    } else {
      return el;
    }
  };
  sum = productSumHelper(array, sum);
  return sum;
}

console.log(productSum([5, 2, [7, -1], 3, [6, [-13, 8], 4]]));
