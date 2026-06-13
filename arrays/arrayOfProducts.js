// o(n*n) time o(n) space
function arrayOfProductsBruteForce(array) {
  const output = [];
  let i = 0;
  let j = 1;
  let tempValue = 1;
  while (i < array.length) {
    if (j === array.length) {
      i++;
      output.push(tempValue);
      tempValue = 1;
      j = 0;
      continue;
    }
    tempValue *= j === i ? 1 : array[j];
    j++;
  }
  return output;
}
// o(n) - time; o(n) - space;
function arrayOfProductsLeftAndRight(array) {
  const products = Array(array.length).fill(1);
  const leftProducts = Array(array.length).fill(1);
  const rightProducts = Array(array.length).fill(1);
  let leftRunningProduct = 1;
  for (let i = 0; i < array.length; i++) {
     leftProducts[i] = leftRunningProduct;
    leftRunningProduct *= array[i];
  }
  let rightRunningProduct = 1;
  for (let i = array.length - 1; i >= 0; i--) {
    rightProducts[i] = rightRunningProduct;
    rightRunningProduct *= array[i];
  }
  for (let i = 0; i < array.length; i++) {
    products[i] = leftProducts[i] * rightProducts[i];
  }
  return products;
}
arrayOfProductsLeftAndRight([5, 1, 4, 2]);
// o(n) - time; o(n) - space;
function arrayOfProductsBestOne(array) {
  const products = Array(array.length).fill(1);
  let leftRunningProduct = 1;
  for (let i = 0; i < array.length; i++) {
    products[i] *= leftRunningProduct;
    leftRunningProduct *= array[i];
  }
  let rightRunningProduct = 1;
  for (let i = array.length - 1; i >= 0; i--) {
    products[i] *= rightRunningProduct;
    rightRunningProduct *= array[i];
  }

  return products;
}
arrayOfProductsBestOne([5, 1, 4, 2]);
