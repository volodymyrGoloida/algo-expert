function generateDocument(characters, document) {
  const frequencyObjectOfChars = buildFrequencyMap(characters);

  // Consume available characters as the document is scanned. Missing or
  // exhausted characters mean the document cannot be generated.
  for (let i = 0; i < document.length; i++) {
    const currentChar = document[i];
    if (
      frequencyObjectOfChars[currentChar] &&
      frequencyObjectOfChars[currentChar] > 0
    ) {
      frequencyObjectOfChars[currentChar] -= 1;
    } else {
      return false;
    }
  }
  return true;
}

function buildFrequencyMap(string) {
  return string.split("").reduce((frequencies, char) => {
    frequencies[char] = (frequencies[char] || 0) + 1;
    return frequencies;
  }, {});
}

// Do not edit the line below.
exports.generateDocument = generateDocument;
