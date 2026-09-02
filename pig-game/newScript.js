'use strict';

const player0 = document.querySelector('.player--0');
const score0 = document.querySelector('#score--0');
const currentScore0 = document.querySelector('#current--0');

const player1 = document.querySelector('.player--1');
const score1 = document.querySelector('#score--1');
const currentScore1 = document.querySelector('#current--1');

const dado = document.querySelector('.dice');

const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');

function init() {
  score0.textContent = 0;
  score1.textContent = 0;

  currentScore0.textContent = 0;
  currentScore1.textContent = 0;

  player0.classList.remove('player--winner');
  player1.classList.remove('player--winner');

  player0.classList.add('player--active');
  player1.classList.remove('player--active');

  playing = true;

  dado.classList.add('hidden');

  total = [0, 0];
  currentPlayer = 0;
  currentScore = 0;
}

function change() {
  document.querySelector(`#current--${currentPlayer}`).textContent = 0;
  currentScore = 0;
  currentPlayer = currentPlayer === 0 ? 1 : 0;
  player0.classList.toggle('player--active');
  player1.classList.toggle('player--active');
}

// Inicio
let currentPlayer, currentScore, playing, total;

init();

// Botao Roll Dice
btnRoll.addEventListener('click', function () {
  if (playing) {
    // Generating a random number
    const numero = Math.trunc(Math.random() * 6 + 1);

    // Display Dice
    dado.classList.remove('hidden');
    dado.src = `src/dice-${numero}.png`;

    if (numero !== 1) {
      currentScore += numero;
      document.querySelector(`#current--${currentPlayer}`).textContent = currentScore;
    }
    else {
      // Switching to next player 
      change()
    }
  }
});

// Botao Hold
btnHold.addEventListener('click', function () {
  if (playing) {
    total[currentPlayer] += currentScore;
    document.querySelector(`#score--${currentPlayer}`).textContent = total[currentPlayer];

    // Winner
    if (total[currentPlayer] >= 100) {
      playing = false;
      document.querySelector(`.player--${currentPlayer}`).classList.add('player--winner');
      document.querySelector(`.player--${currentPlayer}`).classList.remove('player--active');
      dado.classList.add('hidden');
    }
    else {
      change();
    }
  }
});

// Botao New Game
btnNew.addEventListener('click', init);