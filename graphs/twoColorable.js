function twoColorable(edges) {
  const colors = Array(edges.length).fill(null);
  const stack = [0];
  colors[0] = true;

  while (stack.length > 0) {
    const node = stack.pop();
    for (let connection of edges[node]) {
      if(colors[connection] === null) {
        colors[connection] = !colors[node];
        stack.push(connection)
      } else if(colors[connection] === colors[node]) {
        return false
      }
    }
    
  }



  
  return true;
}
// {
//   "edges": [
//     [1, 2],
//     [0, 2],
//     [0, 1]
//   ]
// }
// Do not edit the line below.
exports.twoColorable = twoColorable;
