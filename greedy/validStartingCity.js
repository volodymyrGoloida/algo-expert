function validStartingCity(distances, fuel, mpg) {
  let milesRemaining = 0;
  let startingCityCandidate = 0;
  let milesAtCandidate = 0;

  // The valid start is immediately after the point where the running fuel
  // balance is lowest.
  for (let cityIdx = 1; cityIdx < distances.length; cityIdx++) {
    milesRemaining += fuel[cityIdx - 1] * mpg - distances[cityIdx - 1];

    if (milesRemaining < milesAtCandidate) {
      milesAtCandidate = milesRemaining;
      startingCityCandidate = cityIdx;
    }
  }

  return startingCityCandidate;
}

// Do not edit the line below.
exports.validStartingCity = validStartingCity;
