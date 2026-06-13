function runLengthEncoding(string) {
  const arrOfString = [];
  let countOfEachSubStr = 1;
  //   ........______=========AAAA   AAABBBB   BBB;
  const splittedString = string.split("");
  let i = 0;
  let j = 1;

  while (j <= splittedString.length) {
    if (splittedString[i] === splittedString[j] && countOfEachSubStr < 9) {
      countOfEachSubStr++;
      i++;
      j++;
    } else {
      arrOfString.push(`${countOfEachSubStr}${splittedString[i]}`);
      countOfEachSubStr = 1;
      i = j;
      j = i + 1;
    }
  }
  return arrOfString.join("");
}
console.log(runLengthEncoding("........______=========AAAA   AAABBBB   BBBA"));
