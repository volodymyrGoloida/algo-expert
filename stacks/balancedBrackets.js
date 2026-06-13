let closedBrackets = ["]", "}", ")"];
let openedBrackets = ["[", "{", "("];

function balancedBrackets(string) {
  const stack = [];

  for (let i = 0; i < string.length; i++) {
    const currentBraces = string[i];
    if (closedBrackets.includes(currentBraces) && stack.length === 0) {
      return false;
    }
    if (openedBrackets.includes(currentBraces)) {
      stack.push(currentBraces);
    }
    // ()()[{()})]"
    if (closedBrackets.includes(currentBraces)) {
      const lastBracket = stack[stack.length - 1];
      const squareBracketCheck = currentBraces === "]" && lastBracket === "[";
      const currlyBracesCheck = currentBraces === "}" && lastBracket === "{";
      const parenthesesBracesCheck =
        currentBraces === ")" && lastBracket === "(";
      if (squareBracketCheck || currlyBracesCheck || parenthesesBracesCheck) {
        stack.pop();
      } else {
        return false;
      }
    }
  }
  return stack.length === 0;
}

// Do not edit the line below.
exports.balancedBrackets = balancedBrackets;
