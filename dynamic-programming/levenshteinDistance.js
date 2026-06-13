function levenshteinDistance(str1, str2) {
  const edits = [];
  //str2 is going to be a column
  for (let i = 0; i < str2.length + 1; i++) {
    //str1 is going to be a row;
    const row = [];
    for (let j = 0; j < str1.length + 1; j++) {
      row.push(j);
    }
    row[0] = i;
    edits.push(row);
  }
  for (let i = 1; i < str2.length + 1; i++) {
    for (let j = 1; j < str1.length + 1; j++) {
      const prevDiagonalValue = edits[i - 1][j - 1];
      const prevCol = edits[i - 1][j];
      const prevRow = edits[i][j - 1];
      
      const str2Char = str2[i - 1];
      const str1Char = str1[j - 1];
      if (str2Char === str1Char) {
        edits[i][j] = prevDiagonalValue;
      } else {
        edits[i][j] = 1 + Math.min(prevDiagonalValue, prevCol, prevRow);
      }
    }
  }
  return edits[str2.length][str1.length];
}

const input = {
  str1: "abc",
  str2: "yabd",
};
levenshteinDistance(input.str1, input.str2);

// Do not edit the line below.
exports.levenshteinDistance = levenshteinDistance;
