// Do not edit the class below except for
// the constructor and the createSet, find,
// and union methods. Feel free to add new
// properties and methods to the class.
class UnionFindBruteForcheApproach {
  parents = {};
  constructor() {}
  // o(1) time + space
  createSet(value) {
    this.parents[value] = value;
  }

//   O(n), O(1)
  find(value) {
    if (!(value in this.parents)) {
      return;
    }
    let currentParent = value;
    while (currentParent !== this.parents) {
      currentParent = this.parents[currentParent];
    }
  }
// o(N) o(1)
  union(valueOne, valueTwo) {
    if (!(valueOne in this.parents) || !(valueTwo in this.parents)) {
      return;
    }
    const valueOneRoot = this.find(valueOne);
    const valueTwoRoot = this.find(valueTwo);
    this.parents[valueTwoRoot] = valueOneRoot;
  }
}

// Do not edit the line below.
// exports.UnionFindBruteForcheApproach = UnionFindBruteForcheApproach;

const f = new UnionFindBruteForcheApproach();
