// Do not edit the class below except for the
// populateSuffixTrieFrom and contains methods.
// Feel free to add new properties and methods
// to the class.
class SuffixTrie {
  constructor(string) {
    this.root = {};
    this.endSymbol = '*';
    this.populateSuffixTrieFrom(string);
  }
  // O(N*N) space and time
  populateSuffixTrieFrom(string) {
    for (let i = 0; i < string.length; i++) {
        this.insertSubstringStartingAt(i, string)
    }

  }
  insertSubstringStartingAt(i, string) {
    let node = this.root;
    for (let j = i; j < string.length; j++) {
      const currentLetter = string[j];
      // traversing through green arrow to the end
      if(!(currentLetter in node)) {
        node[currentLetter] = {}
      }
      node = node[currentLetter]
    }
    // Mark the end of this suffix so exact substring lookups can terminate.
    node[this.endSymbol] = true;
  }

  // O(M) time | O(1) space, where M is the queried string length.
  contains(string) {
    let node = this.root;
    for (let letter of string) {
      if(!(letter in node)) {
        return false
      }
      node = node[letter];
    }
    return this.endSymbol in node
  }
}

// Do not edit the line below.
exports.SuffixTrie = SuffixTrie;
