function minimumWaitingTimeOkApproach(queries) {
  let prevSum = 0;
  queries = queries.sort((a, b) => a - b);
  let j = 0;
  let arrOfNumbers = [];
  for (let i = 1; i < queries.length; i++) {
    arrOfNumbers.push(prevSum);
    prevSum += queries[j];
    queries[j] = prevSum;
    j++;
  }
  queries.pop();
  return queries.reduce((acc, el) => acc + el, 0);
}

function minimumWaitingTimeWorstApproach(queries) {
  let prevSum = 0;
  queries = queries.sort((a, b) => a - b);
  let j = 0;
  let arrOfNumbers = [];
  for (let i = 0; i < queries.length; i++) {
    arrOfNumbers.push(prevSum);
    prevSum += queries[i];
  }
  return arrOfNumbers.reduce((acc, el) => acc + el, 0);
}

function minimumWaitingTimeBestApproach(queries) {
  queries = queries.sort((a, b) => a - b);
  let total = 0;
  for (let i = 0; i < queries.length - 1; i++) {
    let diffBetweenCurrentElAndLastEl = queries.length - 1 - i;
    total += queries[i] * diffBetweenCurrentElAndLastEl;
  }
  return total;
}
const minimumWaitingTimeBestApproachOneLine = (queries) =>
  queries
    .sort((a, b) => a - b)
    .reduce((accum, el, index) => {
      let diffBetweenCurrentElAndLastEl = queries.length - 1 - index;
      accum += diffBetweenCurrentElAndLastEl * el;
      return accum;
    }, 0);
console.log(
  minimumWaitingTimeBestApproachOneLine([3, 2, 1, 2, 6]),
  "minimumWaitingTimeBestApproachOneLine"
);
