const choices = document.querySelectorAll('.choice');
const userImage = document.getElementById('user-image');
const computerImage = document.getElementById('computer-image');
const resultTextEl = document.getElementById('result-text');
const scoreEl = document.getElementById('score');
const roundInfoEl = document.getElementById('round-info');
const restartBtn = document.getElementById('restart-btn');

let userScore = 0;
let compScore = 0;
let round = 1;
const totalRounds = 5;

choices.forEach(choice => {
  choice.addEventListener('click', () => {
    playSound('clickSound');
    playRound(choice.dataset.choice);
  });
});

function playRound(userChoice) {
  if (round > totalRounds) return;

  const compChoice = getComputerChoice();
  displayChoices(userChoice, compChoice);
  const result = determineWinner(userChoice, compChoice);

  resultTextEl.textContent = result.message;
  scoreEl.textContent = `Score: You ${userScore} - ${compScore} Computer`;

  roundInfoEl.textContent = `Round ${round} of ${totalRounds}`;
  round++;

  if (round > totalRounds) endGame();
}

function displayChoices(user, comp) {
  userImage.src = `assets/${user}.png`;
  computerImage.src = `assets/${comp}.png`;
  userImage.classList.remove('hidden');
  computerImage.classList.remove('hidden');

  userImage.style.transform = 'scale(1.1)';
  computerImage.style.transform = 'scale(1.1)';
  setTimeout(() => {
    userImage.style.transform = 'scale(1)';
    computerImage.style.transform = 'scale(1)';
  }, 300);
}

function getComputerChoice() {
  const items = ['rock', 'paper', 'scissors'];
  return items[Math.floor(Math.random() * 3)];
}

function determineWinner(user, comp) {
  if (user === comp) {
    return { message: "It's a Draw!" };
  }

  if (
    (user === 'rock' && comp === 'scissors') ||
    (user === 'paper' && comp === 'rock') ||
    (user === 'scissors' && comp === 'paper')
  ) {
    userScore++;
    return { message: 'You Win this round!' };
  } else {
    compScore++;
    return { message: 'You Lose this round!' };
  }
}

function playSound(id) {
  const sound = document.getElementById(id);
  sound.currentTime = 0;
  sound.play();
}

function endGame() {
  let finalMsg = '';
  if (userScore > compScore) {
    finalMsg = '🏆 You Won the Game!';
    playSound('winSound');
  } else if (userScore < compScore) {
    finalMsg = '💀 You Lost the Game!';
    playSound('loseSound');
  } else {
    finalMsg = "🤝 It's a Tie Overall!";
    playSound('drawSound');
  }

  resultTextEl.textContent = finalMsg;
  restartBtn.classList.remove('hidden');
}

restartBtn.addEventListener('click', () => {
  userScore = 0;
  compScore = 0;
  round = 1;
  resultTextEl.textContent = 'Make your move!';
  scoreEl.textContent = 'Score: You 0 - 0 Computer';
  roundInfoEl.textContent = 'Round 1 of 5';
  restartBtn.classList.add('hidden');
  userImage.classList.add('hidden');
  computerImage.classList.add('hidden');
});
