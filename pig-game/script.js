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

function trocar () {
  if (currentPlayer === 0) {
    player0.classList.remove('player--active');
    player1.classList.add('player--active');
    currentPlayer = 1;
    current0 = 0; 
    currentScore0.textContent = current0;
  } 
  else {
    player0.classList.add('player--active');
    player1.classList.remove('player--active');
    currentPlayer = 0;
    current1 = 0;
    currentScore1.textContent = current1;
  }
}

function imgDado () {
  dado.classList.remove('hidden');
  switch (numero) {
    case 1:
      dado.src = 'src/dice-1.png';
      break;
    case 2:
      dado.src = 'src/dice-2.png';
      break;
    case 3: 
      dado.src = 'src/dice-3.png';
      break;
    case 4: 
      dado.src = 'src/dice-4.png';
      break;
    case 5: 
      dado.src = 'src/dice-5.png';
      break;
    case 6:
      dado.src = 'src/dice-6.png';
      break;
  }
}

function roll () {
  numero = Math.trunc(Math.random() * 6 + 1);
  imgDado();
  if (currentPlayer === 0) {
    current0 += numero;
    currentScore0.textContent = current0;
  }
  else {
    current1 += numero;
    currentScore1.textContent = current1;
  }

  if (numero === 1) {
    trocar()
  }
}

function hold () {
  if (currentPlayer === 0) {
    total0 += current0;
    score0.textContent = total0;

    if (total0 >= 100) {
      winner();
      currentScore0.textContent = current0;
      return 1;
    }
  }
  else {
    total1 += current1;
    score1.textContent = total1;

    if (total1 >= 100) {
      winner();
      currentScore1.textContent = current1;
      return 1;
    }
  }
  trocar();
}

function newGame () {
  if (win) {
    currentPlayer === 0 ? player0.classList.remove('player--winner') : player1.classList.remove('player--winner');
    btnRoll.addEventListener('click', roll);
    btnHold.addEventListener('click', hold);  
    win = false;
  }

  currentPlayer = 0;
  player0.classList.add('player--active');
  player1.classList.remove('player--active');
  dado.classList.add('hidden');

  current1 = 0;
  current0 = 0;
  total0 = 0;
  total1 = 0
  currentScore0.textContent = current0;
  currentScore1.textContent = current1;
  score0.textContent = total0;
  score1.textContent = total1;

}

function winner () {
  win = true;
  if (currentPlayer === 0) {
    player0.classList.add('player--winner');
  }
  else {
    player1.classList.add('player--winner');
  }

  btnHold.removeEventListener('click', hold);
  btnRoll.removeEventListener('click', roll);
  dado.classList.add('hidden');
}

// Inicio
let numero, currentPlayer, current0, current1, total0, total1;
let win = false;

newGame();

// Botao Roll Dice
btnRoll.addEventListener('click', roll);

// Botao Hold
btnHold.addEventListener('click', hold);

// Botao New Game
btnNew.addEventListener('click', newGame);