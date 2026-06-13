function numberOfWaysToMakeChange(n, denoms) {
  const ways = Array(n + 1).fill(0);
  ways[0] = 1;
  for (let denom of denoms) {
    for (let amount = 1; amount < ways.length; amount++) {
      if (denom <= amount) {
        ways[amount] += ways[amount - denom];
      }
    }
  }
  return ways[n];
}

// Do not edit the line below.
const testCaseFor0 = {
  n: 7,
  denoms: [2, 4],
};

const testCaseFor = {
  n: 4,
  denoms: [1, 5, 10, 25],
};

numberOfWaysToMakeChange(testCaseFor0.n, testCaseFor0.denoms);
