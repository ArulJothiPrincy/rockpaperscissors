console.log("JS is running");

// Computer choice
function getComputerChoice() {
  let random = Math.random();

  if (random < 0.33) return "rock";
  else if (random < 0.66) return "paper";
  else return "scissors";
}

// Human choice (fixed for null input)
function getHumanChoice() {
  let choice = prompt("Enter rock, paper or scissors:");

  if (choice === null) {
    return null; // user pressed cancel
  }

  return choice;
}

// Main game
function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    if (!humanChoice) {
      console.log("⚠️ No input given. Skipping round.");
      return;
    }

    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice) {
      console.log("It's a tie!");
    } 
    else if (
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "scissors" && computerChoice === "paper")
    ) {
      humanScore++;
      console.log("✅ You win! " + humanChoice + " beats " + computerChoice);
    } 
    else {
      computerScore++;
      console.log("❌ You lose! " + computerChoice + " beats " + humanChoice);
    }
  }

  for (let i = 1; i <= 5; i++) {
    console.log("----------");
    console.log("Round " + i);

    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);
  }

  console.log("==========");
  console.log("Final Score:");
  console.log("You:", humanScore);
  console.log("Computer:", computerScore);

  if (humanScore > computerScore) {
    console.log("🎉 You won the game!");
  } else if (computerScore > humanScore) {
    console.log("💻 Computer won the game!");
  } else {
    console.log("🤝 It's a tie game!");
  }
}

// Start game
