// Feel free to add new properties and methods to the class.
class MinMaxStack {

  constructor( ) {
    this.stack = [];
    this.minMaxStack = [];
  }  
  
  peek() {
    return this.stack[this.stack.length - 1]
  }

  pop() {
    const poppedElement = this.stack.pop();
    this.minMaxStack.pop();
    return poppedElement
  }

  push(number) {
    if(this.stack.length === 0) {
      this.stack.push(number);
      this.minMaxStack.push({
        min: number,
        max: number,
      })
      return;
    }
    this.stack.push(number)
    const {min: currentMin, max: currentMax} = this.minMaxStack[this.minMaxStack.length - 1];
    this.minMaxStack.push({
      min: Math.min(currentMin, number),
      max: Math.max(currentMax, number)
    })
    
  }

  getMin() {
    return this.minMaxStack[this.minMaxStack.length - 1]?.min;
  }

  getMax() {
    return this.minMaxStack[this.minMaxStack.length - 1]?.max;
  }
}

// Do not edit the line below.
exports.MinMaxStack = MinMaxStack;
