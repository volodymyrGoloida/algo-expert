const POINTS_COUNT = 3
const WIN_NUMBER = 1
const LOST_NUMBER = 0
function tournamentWinner(competitions, results) {
  const groupedCompetition = {}
  let maxScoredPointsBy = { competitionName: null, scoredPoints: 0 }

  for (let i = 0; i < competitions.length; i++) {
    const teamThatWon = results[i] === LOST_NUMBER ? competitions[i][1] : competitions[i][0]
    if (groupedCompetition[teamThatWon]) {
      groupedCompetition[teamThatWon] += POINTS_COUNT
    } else {
      groupedCompetition[teamThatWon] = POINTS_COUNT

      if (i === 0) {
        maxScoredPointsBy.competitionName = teamThatWon
        maxScoredPointsBy.scoredPoints = groupedCompetition[teamThatWon]
      }
    }

    if (
      Math.max(groupedCompetition[teamThatWon], maxScoredPointsBy.scoredPoints) ===
      groupedCompetition[teamThatWon]
    ) {
      maxScoredPointsBy.competitionName = teamThatWon
      maxScoredPointsBy.scoredPoints = groupedCompetition[teamThatWon]
    }
  }
  return maxScoredPointsBy.competitionName
}
console.log(tournamentWinner(
  [
    ["HTML", "C#"],
    ["C#", "Python"],
    ["Python", "HTML"],
  ],
  [0, 0, 1]
))
