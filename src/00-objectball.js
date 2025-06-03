const gameObject = () => {
  return {
    home: {
      teamName: "Brooklyn Nets",
      colors: ["Black", "White"],
      players: {
        "Alan Anderson": {
          number: 0,
          shoe: 16,
          points: 22,
          rebounds: 12,
          assists: 12,
          steals: 3,
          blocks: 1,
          slamDunks: 1,
        },
        "Reggie Evans": {
          number: 30,
          shoe: 14,
          points: 12,
          rebounds: 12,
          assists: 12,
          steals: 12,
          blocks: 12,
          slamDunks: 7,
        },
        "Brook Lopez": {
          number: 11,
          shoe: 17,
          points: 17,
          rebounds: 19,
          assists: 10,
          steals: 3,
          blocks: 1,
          slamDunks: 15,
        },
        "Mason Plumlee": {
          number: 1,
          shoe: 19,
          points: 26,
          rebounds: 12,
          assists: 6,
          steals: 3,
          blocks: 8,
          slamDunks: 5,
        },
        "Jason Terry": {
          number: 31,
          shoe: 15,
          points: 19,
          rebounds: 2,
          assists: 2,
          steals: 4,
          blocks: 11,
          slamDunks: 1,
        },
      },
    },
    away: {
      teamName: "Charlotte Hornets",
      colors: ["Turquoise", "Purple"],
      players: {
        "Jeff Adrien": {
          number: 4,
          shoe: 18,
          points: 10,
          rebounds: 1,
          assists: 1,
          steals: 2,
          blocks: 7,
          slamDunks: 2,
        },
        "Bismak Biyombo": {
          number: 0,
          shoe: 16,
          points: 12,
          rebounds: 4,
          assists: 7,
          steals: 7,
          blocks: 15,
          slamDunks: 10,
        },
        "DeSagna Diop": {
          number: 2,
          shoe: 14,
          points: 24,
          rebounds: 12,
          assists: 12,
          steals: 4,
          blocks: 5,
          slamDunks: 5,
        },
        "Ben Gordon": {
          number: 8,
          shoe: 15,
          points: 33,
          rebounds: 3,
          assists: 2,
          steals: 1,
          blocks: 1,
          slamDunks: 0,
        },
        "Brendan Haywood": {
          number: 33,
          shoe: 15,
          points: 6,
          rebounds: 12,
          assists: 12,
          steals: 22,
          blocks: 5,
          slamDunks: 12,
        },
      },
    },
  }
}
const game = gameObject()

const homeTeam = game["home"]
const awayTeam = game["away"]

const homeTeamName = homeTeam["teamName"]
const awayTeamName = awayTeam["teamName"]

const homePlayers = homeTeam["players"]
const awayPlayers = awayTeam["players"]
const allPlayerStats = {...homePlayers, ...awayPlayers}

const numPointsScored = (playerName) => allPlayerStats[playerName]["points"]

const shoeSize = (playerName) => allPlayerStats[playerName]["shoe"]

const teamColors = (teamName) => {
  if (teamName === awayTeamName) {
    return awayTeam["colors"]
  } else {
    return homeTeam["colors"]
  }
}

const teamNames = () => [homeTeamName, awayTeamName]

const playerNumbers = (teamName) => {
  if (teamName === awayTeamName) {
    return (awayNumbers = Object.values(awayPlayers).map(
      (numbers) => numbers.number
    ))
  } else if (teamName === homeTeamName) {
    return (homeNumbers = Object.values(homePlayers).map(
      (numbers) => numbers.number
    ))
  }
}

const playerStats = (playerName) => allPlayerStats[playerName]

const playerWithLargestShoes = () => {
  let playerName
  let largestShoe = 0
  for (const name in allPlayerStats) {
    const stats = allPlayerStats[name]
    const currentShoe = stats["shoe"]
    if (currentShoe > largestShoe) {
      largestShoe = currentShoe
      playerName = name
    }
  }
  return playerName
}

const bigShoeRebounds = () => playerStats(playerWithLargestShoes())["rebounds"]

const mostPointsScored = () => {
  let playerName
  let highestPoints = 0
  for (const name in allPlayerStats) {
    const stats = allPlayerStats[name]
    const currentHighestPoints = stats["points"]
    if (currentHighestPoints > highestPoints) {
      highestPoints = currentHighestPoints
      playerName = name
    }
  }
  return playerName
}

console.log("Number Points Scored: ", numPointsScored("Alan Anderson"))
console.log("Shoe Size: ", shoeSize("Alan Anderson"))
console.log("Team Colors: ", teamColors("Charlotte Hornets"))
console.log("Team Names: ", teamNames())
console.log("Player Numbers: ", playerNumbers("Brooklyn Nets"))
console.log("Player Stats: ", playerStats("Alan Anderson"))
console.log("Big Shoe Rebound: ", bigShoeRebounds())
console.log("Player with Highest Points: ", mostPointsScored())
