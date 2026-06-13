function dijkstrasAlgorithm(start, edges) {
  const minDistances = Array(edges.length).fill(Infinity);
  minDistances[start] = 0;

  const initialDistances = minDistances.map((distance, vertex) => [
    vertex,
    distance,
  ]);
  const minDistancesHeap = new MinHeap(initialDistances);

  while (!minDistancesHeap.isEmpty()) {
    const [vertex, currentMinDistance] = minDistancesHeap.remove();
    if (currentMinDistance === Infinity) {
      break;
    }

    for (const [destination, distanceToDestination] of edges[vertex]) {
      const newPathDistance = currentMinDistance + distanceToDestination;
      if (newPathDistance < minDistances[destination]) {
        minDistances[destination] = newPathDistance;
        minDistancesHeap.update(destination, newPathDistance);
      }
    }
  }

  return minDistances.map((distance) => (distance === Infinity ? -1 : distance));
}

class MinHeap {
  constructor(array) {
    this.vertexMap = array.reduce((map, [vertex], idx) => {
      map[vertex] = idx;
      return map;
    }, {});
    this.heap = this.buildHeap(array);
  }

  buildHeap(array) {
    const firstParentIdx = Math.floor((array.length - 2) / 2);
    for (let currentIdx = firstParentIdx; currentIdx >= 0; currentIdx--) {
      this.siftDown(currentIdx, array.length - 1, array);
    }
    return array;
  }

  siftDown(currentIdx, endIdx, heap) {
    let childOneIdx = currentIdx * 2 + 1;
    while (childOneIdx <= endIdx) {
      const childTwoIdx = currentIdx * 2 + 2 <= endIdx ? currentIdx * 2 + 2 : -1;
      const idxToSwap =
        childTwoIdx !== -1 && heap[childTwoIdx][1] < heap[childOneIdx][1]
          ? childTwoIdx
          : childOneIdx;

      if (heap[idxToSwap][1] >= heap[currentIdx][1]) {
        return;
      }

      this.swap(currentIdx, idxToSwap, heap);
      currentIdx = idxToSwap;
      childOneIdx = currentIdx * 2 + 1;
    }
  }

  siftUp(currentIdx, heap) {
    let parentIdx = Math.floor((currentIdx - 1) / 2);
    while (currentIdx > 0 && heap[currentIdx][1] < heap[parentIdx][1]) {
      this.swap(currentIdx, parentIdx, heap);
      currentIdx = parentIdx;
      parentIdx = Math.floor((currentIdx - 1) / 2);
    }
  }

  isEmpty() {
    return this.heap.length === 0;
  }

  remove() {
    this.swap(0, this.heap.length - 1, this.heap);
    const removedValue = this.heap.pop();
    delete this.vertexMap[removedValue[0]];
    this.siftDown(0, this.heap.length - 1, this.heap);
    return removedValue;
  }

  update(vertex, value) {
    const index = this.vertexMap[vertex];
    this.heap[index] = [vertex, value];
    this.siftUp(index, this.heap);
  }

  swap(i, j, heap) {
    this.vertexMap[heap[i][0]] = j;
    this.vertexMap[heap[j][0]] = i;
    const temp = heap[j];
    heap[j] = heap[i];
    heap[i] = temp;
  }
}

// Do not edit the line below.
exports.dijkstrasAlgorithm = dijkstrasAlgorithm;
