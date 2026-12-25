const playerScoreText = document.getElementById("playerScoreText");
const computerScoreText = document.getElementById("computerScoreText");
const playerChoiceHeader = document.getElementById("playerChoiceHeader");
const computerChoiceHeader = document.getElementById("computerChoiceHeader");
const playerChoiceText = document.getElementById("playerChoiceText");
const computerChoiceText = document.getElementById("computerChoiceText");
const playerChoiceEmoji = document.getElementById("playerChoiceEmoji");
const computerChoiceEmoji = document.getElementById("computerChoiceEmoji");
const message = document.getElementById("message");

const choices = {
    1: "ROCK",
    2: "PAPER",
    3: "SCISSORS",
    4: "🪨",
    5: "📃",
    6: "✂️"
}

let computerChoice;
let playerChoice = 0;
let playerScore = 0;
let computerScore = 0;

function playerChoiceRock() {
    playerChoice = 1;
    updateUI();
}
function playerChoicePaper() {
    playerChoice = 2;
    updateUI();
}
function playerChoiceScissors() {
    playerChoice = 3;
    updateUI();
}

function playerDisplay() {
    playerChoiceHeader.textContent = "You chose";
    playerChoiceText.textContent = choices[playerChoice];
    playerChoiceEmoji.textContent = choices[playerChoice + 3];
}

function computerDisplay() {
    computerChoiceHeader.textContent = "Computer chose";
    computerChoiceText.textContent = choices[computerChoice];
    computerChoiceEmoji.textContent = choices[computerChoice + 3];
}

function result() {
    if(playerChoice === computerChoice) {
        message.style.color = "lightgray";
        message.textContent = "TIE";
    }
    else if((playerChoice === 1 && computerChoice === 2) ||
    (playerChoice === 2 && computerChoice === 3) ||
    (playerChoice === 3 && computerChoice === 1)) {
        message.style.color = "#ffa6a6";
        message.textContent = "COMPUTER WON";
        computerScore++;
        computerScoreText.textContent = computerScore;
    }
    else {
        message.style.color = "lightgreen";
        message.textContent = "YOU WON";
        playerScore++;
        playerScoreText.textContent = playerScore;
    }
}

function updateUI() {
    computerChoice = Math.floor(Math.random() * 3) + 1;
    playerDisplay();
    computerDisplay();
    result();
}