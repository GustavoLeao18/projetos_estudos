'use strict';

// Function to chance de text content of the element
function displayContent (element, text) {
  document.querySelector(element).textContent = text;
}

// Function to take an random number
function number () {
  return(Math.trunc(Math.random() * 20) + 1);
}

let secretNumber = number();
let score = 20;
let highScore = 0;

// Button Check
document.querySelector('.check').addEventListener('click', function() {
  const guess = Number(document.querySelector('.guess').value);
  
  if (!guess) {
    displayContent('.message', '🚫 No number!');
  }
  else if (guess === secretNumber) {
    displayContent('.message', '🎉 Correct Number!');

    document.querySelector('body').style.backgroundColor = '#60b347';

    document.querySelector('.number').style.width = '30rem';

    displayContent('.number', secretNumber);
    
    if (score > highScore) {
      highScore = score;
      displayContent('.highscore', highScore);
    }
  }
  else if (guess !== secretNumber) {
    if (score <= 1) {
      displayContent('.message', 'You lost the game');
      displayContent('.score', 0);
    }
    else {
      score--;
      displayContent('.score', score)
      displayContent('.message', guess < secretNumber ? '📉 Too low!' : '📈 Too high!');
    }
  }
}) 

// Button Again
document.querySelector('.again').addEventListener('click', function() {
  secretNumber = number();
  
  score = 20;
  displayContent('.score', score);

  document.querySelector('body').style.backgroundColor = '#222';
  
  displayContent('.message', 'Start guessing...');

  displayContent('.number', '?');

  document.querySelector('.number').style.width = '15rem';

  document.querySelector('.guess').value = '';
})
