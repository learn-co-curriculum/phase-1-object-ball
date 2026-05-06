function gameObject() {
  const teams = {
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
          points: 22,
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
  };

  return teams;
}

function homeTeamName() {
  return gameObject()["home"]["teamName"];
}

console.log(homeTeamName());

// 5.13 Function Building
const game = gameObject();

function findPlayer(playerName) {
  for(const key in game.home.players) {
    if(key == playerName) {
        return game.home.players[key];
    }
  }
  for(const key in game.away.players) {
    if(key == playerName) {
        return game.away.players[key];
    }
  }
  return "player not found"
}

function numPointsScored(playerName) {
    if(typeof findPlayer(playerName) === "object") {
        return findPlayer(playerName)["points"]
    }
    else {
        return findPlayer(playerName);
    }
}

function shoeSize(playerName) {
    if(typeof findPlayer(playerName) === "object") {
        return findPlayer(playerName)["shoe"]
    }
    else {
        return findPlayer(playerName);
    }
}

function teamColors(teamName) {
    if (game.home.teamName === teamName) {
        return game.home.colors;
    }else if (game.away.teamName === teamName) {
        return game.away.colors;
    }

    return "team not found"
}

function teamNames() {
    const teams = [];
    // I know that I could just directly grab the keys for this part similar to the playerName thing, but I feel like that
    // goes around the intent of this lab to use some of the iteration stuff we learned. 
    // (That also means I probably did playerName/teamColors "wrong"... but it works sooooo)
    function findTeams(gameObj) {
      if(gameObj["teamName"] !== undefined) {
        teams.push(gameObj["teamName"])
      }
      if(typeof gameObj === "object") {
        for(const key in gameObj) {
          findTeams(gameObj[key])
        }
      }
    }

    findTeams(game);
        
    return teams
}

function playerNumbers(teamName) {
  const playerNums = [];

  function findTeams(gameObj) {
      if(gameObj["teamName"] !== undefined) {
        if(gameObj["teamName"] === teamName) {
          for(const player in gameObj["players"]) {
            playerNums.push(gameObj["players"][player]["number"])
          }
        }
      }
      if(typeof gameObj === "object") {
        for(const key in gameObj) {
          findTeams(gameObj[key])
        }
      }
    }

    findTeams(game);

    return playerNums;
}

function playerStats(playerName) {
  return findPlayer(playerName);
}

function bigShoeRebounds() {
  let biggestShoe = {shoe: 0};

  function findShoes(gameObj) {
    if(gameObj["shoe"] !== undefined && gameObj["shoe"] > biggestShoe.shoe) {
      console.log(gameObj)
      biggestShoe = gameObj
    }
    if(typeof gameObj === "object") {
      for(const key in gameObj) {
        findShoes(gameObj[key]);
      }
    }
  }

  findShoes(game);

  return biggestShoe["rebounds"];
}

function mostPointsScored() {
  let mostPoints = {points: 0};
  let highestScorer = "";

  function findHighestScore(gameObj) {
    console.log(gameObj)
    for(const key in gameObj) {
      if(gameObj[key]["points"] !== undefined && gameObj[key]["points"] > mostPoints.points) {
        mostPoints = gameObj[key];
        highestScorer = key;
      }
      if(typeof gameObj === "object") {
        findHighestScore(gameObj[key])
      }
    }
    
  }

  findHighestScore(game);

  return highestScorer;
}

// I feel like the "currentTeam" thing is hacky, but.... it's what I thought of and it works :p
function winningTeam() {
  let away = 0;
  let home = 0;
  let currentTeam = "";

  function addScores(gameObj) {
    for(const key in gameObj) {
      if(key === "home") {
        currentTeam = "home"
      }
      if(key === "away") {
        currentTeam = "away"
      }

      if(gameObj[key]["points"] !== undefined) {
        if(currentTeam === "home") {
          home += gameObj[key]["points"]
          // console.log(`Adding to home score: ${gameObj[key]["points"]} -> ${home}`)
        }
        if(currentTeam === "away") {
          away += gameObj[key]["points"]
          // console.log(`Adding to away score: ${gameObj[key]["points"]} -> ${away}`)
        }
      }

      if(typeof gameObj === "object") {
        addScores(gameObj[key]);
      }
    }
  }

  addScores(game);

  if(away > home) {
    return `${game.away.teamName} win!`
  }else if(home > away){
    return `${game.home.teamName} win!`
  }else {
    return "It's a tie! (Or my code sucks)"
  }
}

function playerWithLongestName() {
  let longestName = "";

  function grabNames(gameObj) {
    for(const key in gameObj) {
      if (gameObj["players"] !== undefined) {
        for (const player in gameObj["players"]) {
          //console.log(`${player}: player.length: ${player.length} || longestName.length: ${longestName.length}`);
          if (player.length > longestName.length) {
            longestName = player;
          }
        }
      }
      if(typeof gameObj === "object") {
        grabNames(gameObj[key]);
      }
    }
    
  }

  grabNames(game);

  return longestName;
}

function doesLongNameStealATon() {
  const longestNameSteals = (() => {
    let steals = 0;
    function grabSteals(gameObj) {
      for(const key in gameObj) {
        if(key === playerWithLongestName()) {
          steals = gameObj[key]["steals"];
        }
        if(typeof gameObj === "object") {
          grabSteals(gameObj[key]);
        }
      }
    }
    grabSteals(game);

    return steals;
  })()
  let longestHasMostSteals = true;

  function compareSteals(gameObj) {
    for(const key in gameObj) {
      if(gameObj[key]["steals"] !== undefined && gameObj[key]["steals"] > longestNameSteals) {
        longestHasMostSteals = false;
        break;
      }
    }
  }

  return longestHasMostSteals;
}