function semordnilap(words) {
  const checkIfItIsPalindrome = (word, secondWord) =>
    word === secondWord.split("").reverse().join("");
  let j = 1;
  const res = [];
  let i = 0;
  while (i < words.length) {
    const oneWord = words[i];
    const secondWord = words[j];

    if (secondWord !== "" && !secondWord) {
      break;
    }
    if (checkIfItIsPalindrome(oneWord, secondWord)) {
      res.push([oneWord, secondWord]);
      i++;
      words[j] = "";
      j = i + 1;
      continue;
    }
    if (j === words.length - 1) {
      i++;
      if (i === words.length - 1) {
        break;
      }
      j = i + 1;
      continue;
    }
    j++;
  }
  return res.filter(([el]) => !!el);
}
// const words = ["abcde", "edcba", "edbc", "edb", "cbde", "abc"];
const words = ["dog", "god"];
// const words = [
//   [
//     ["dog", "god"],
//     ["desserts", "stressed"],
//     ["evil", "live"],
//     ["palindromes", "semordnilap"],
//   ],
// ];
// const words = [
//   "liver",
//   "dog",
//   "hello",
//   "desserts",
//   "evil",
//   "test",
//   "god",
//   "stressed",
//   "racecar",
//   "palindromes",
//   "semordnilap",
//   "abcd",
//   "live",
// ];

semordnilap(words);
//   ["abcde", "edcba"],
//   ["cbde", "edbc"]
