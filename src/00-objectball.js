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

const homePlayers = game["home"]["players"]
const awayPlayers = game["away"]["players"]
const allPlayerStats = {...homePlayers, ...awayPlayers}

const numPointsScored = (playerName) => allPlayerStats[playerName]["points"]

const shoeSize = (playerName) => allPlayerStats[playerName]["shoe"]

const teamColors = (teamName) => {
  if (teamName === game["away"]["teamName"]) {
    return game["away"]["colors"]
  } else {
    return game["home"]["colors"]
  }
}

const teamNames = () => [game["home"]["teamName"], game["away"]["teamName"]]

const playerNumbers = (teamName) => {
  if (teamName === game["away"]["teamName"]) {
    const awayValues = Object.values(awayPlayers)
    const awayNumbers = awayValues.map((numbers) => numbers.number)
    return awayNumbers
  } else if (teamName === game["home"]["teamName"]) {
    const homeValues = Object.values(homePlayers)
    const homeNumbers = homeValues.map((numbers) => numbers.number)
    return homeNumbers
  }
}
playerNumbers()

const playerStats = (playerName) => allPlayerStats[playerName]

console.log("Number Points Scored: ", numPointsScored("Alan Anderson"))
console.log("Shoe Size: ", shoeSize("Alan Anderson"))
console.log("Team Colors: ", teamColors("Charlotte Hornets"))
console.log("Team Names: ", teamNames())
console.log("Player Numbers: ", playerNumbers("Charlotte Hornets"))
console.log("Player Stats: ", playerStats("Alan Anderson"))
