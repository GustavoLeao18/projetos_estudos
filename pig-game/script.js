'use strict';


// Player 1
const player0 = document.querySelector('.player--0');
const current0 = document.querySelector('#current--0');
const score0 = document.querySelector('#score--0');

// Player 2
const player1 = document.querySelector('.player--1');
const current1 = document.querySelector('#current--1');
const score1 = document.querySelector('#score--1');

//Imagem Dado
const dice = document.querySelector('.dice');

// Botões
const btnRoll = document.querySelector('.btn--roll');
const btnNew = document.querySelector('.btn--new');
const btnHold = document.querySelector('.btn--hold');

function zerar0() {
  points0 = 0;
  currentPlayer = 1;
  player0.classList.remove('player--active');
  player1.classList.add('player--active');
  current0.textContent = 0;
}

function zerar1() {
  points1 = 0;
  currentPlayer = 0;
  player0.classList.add('player--active');
  player1.classList.remove('player--active');
  current1.textContent = 0;
}

function winner (player) {
  player.classList.add('player--winner');
  btnRoll.removeEventListener('click', rollDice);
  btnHold.removeEventListener('click', hold);
  dice.classList.add('hidden');
}

const rollDice = function () {
  numberDice = Math.trunc(Math.random() * 6) + 1;

  if (numberDice === 1) {
    // Imagem dado
    dice.src = 'src/dice-1.png';
    
    // Logica
    if (currentPlayer === 0) {
      zerar0();
    }
    else if (currentPlayer === 1) {
      zerar1();
    }
  }
  else if (numberDice !== 1) {
    // Imagem dado
    switch (numberDice) {
      case 2:
        dice.src = 'src/dice-2.png';
        break;
      case 3:
        dice.src = 'src/dice-3.png';
        break;
      case 4:
        dice.src = 'src/dice-4.png';
        break;
      case 5:
        dice.src = 'src/dice-5.png';
        break;
      case 6:
        dice.src = 'src/dice-6.png';
        break;
    }
    // Logica
    if (currentPlayer === 0) {
      points0 += numberDice;
      current0.textContent = points0;
    }
    else if (currentPlayer === 1) {
      points1 += numberDice;
      current1.textContent = points1;
    }
  }
  dice.classList.remove('hidden');  
}

const hold = function () {
  if (currentPlayer === 0) {
    totalPoints0 += points0;
    score0.textContent = totalPoints0;
    if (totalPoints0 >= 100) {
      winner(player0);
    }
    else {
      zerar0();
    }
  }
  else if (currentPlayer === 1) {
    totalPoints1 += points1;
    score1.textContent = totalPoints1;
    if (totalPoints1 >= 100) {
      winner(player1)
    }
    else {
      zerar1();
    }
  }
}

function start () {
  points0 = 0;
  points1 = 0;
  totalPoints0 = 0;
  totalPoints1 = 0;
  currentPlayer = 0;
  score0.textContent = 0;
  score1.textContent = 0;
}

function restart () {
  current0.textContent = 0;
  current1.textContent = 0;
  player0.classList.add('player--active');
  player1.classList.remove('player--active');
  dice.classList.add('hidden');
}

// MAIN
let points0;
let points1;
let totalPoints0;
let totalPoints1;
let currentPlayer;
let numberDice;

start();

btnRoll.addEventListener('click', rollDice);

btnHold.addEventListener('click', hold);

btnNew.addEventListener('click', function () {
  if (totalPoints0 >= 100) {
    player0.classList.remove('player--winner')
  } 
  else if (totalPoints1 >= 100) {
    player1.classList.remove('player--winner');
  }
  start();
  restart();
  btnRoll.addEventListener('click', rollDice);
  btnHold.addEventListener('click', hold);
})
