function commonCharacters(strings) {
  const stringsWithUniqueChars = strings.map((str) =>
    [...new Set(str.split(""))].join("")
  );
  const mainCharacters = {};
  stringsWithUniqueChars.map((str) => {
    const strSplitted = str.split("");
    for (let i = 0; i < strSplitted.length; i++) {
      const char = strSplitted[i];
      if (mainCharacters[char]) {
        mainCharacters[char] += 1;
      } else {
        mainCharacters[char] = 1;
      }
    }
  });
  return Object.entries(mainCharacters)
    .filter(([key, value]) => value >= strings.length)
    .map(([key]) => key);
}
console.log(commonCharacters(["abc", "bcd", "cbad"]));
