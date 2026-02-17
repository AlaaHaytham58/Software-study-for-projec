const choices = ["rock", "paper", "scissor"];
const playerScoreDisplay = document.getElementById("player-score");
const computerScoreDisplay = document.getElementById("computer-score");
const resultDisplay = document.getElementById("result");

document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", event => {
        const playerChoice = event.currentTarget.id; 
        const computerChoice = choices[Math.floor(Math.random() * 3)];
        
        let message = "";

        if (playerChoice === computerChoice) {
            message = `It's a tie! Both chose ${playerChoice}`;
        } 
        else if (
            (playerChoice === "rock" && computerChoice === "scissor") ||
            (playerChoice === "paper" && computerChoice === "rock") ||
            (playerChoice === "scissor" && computerChoice === "paper")
        ) {
            message = `You win! ${playerChoice} beats ${computerChoice}`;
            playerScoreDisplay.textContent = parseInt(playerScoreDisplay.textContent) + 1;
        } 
        else {
            message = `Computer wins! ${computerChoice} beats ${playerChoice}`;
            computerScoreDisplay.textContent = parseInt(computerScoreDisplay.textContent) + 1;
        }

        resultDisplay.textContent = message;
    });
});
