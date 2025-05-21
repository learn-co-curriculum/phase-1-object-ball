console.log("Advanced debugging example running.")

// first, define the function.
function goodPractices() {
  let game = gameObject()
  for (let gameKey in game) {
    // are you ABSOLUTELY SURE what 'gameKey' is?
    // use the debugger to find out!

    let teamObj = game[gameKey]
    for (let teamKey in teamObj) {
      // are you ABSOLUTELY SURE what 'teamKey' is?
      // use debugger to find out!

      // what is 'data' at each loop through out this block?
      // when will the following line of code work and when will it break?
      if (teamKey === "players") {
        let data = teamObj[teamKey]
        for (let key in data) {
          debugger
        }
      }
    }
  }
}

// then, call the function so it runs!
goodPractices()
