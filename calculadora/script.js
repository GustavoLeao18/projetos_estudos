'use strict';

// Visor
const visor = document.querySelector('.numero-visor');

// Numeros
const numeros = document.querySelectorAll('.numero');

// Ponto
const ponto = document.querySelector('.ponto');

// Operacoes
const operacao = document.querySelectorAll('.operacao');

// Resultado
const result = document.querySelector('.result');

// AC
const ac = document.querySelector('.ac');

// CE
const ce = document.querySelector('.ce');

function soma (x, y) {
  return x + y;
}

function subtracao (x, y) {
  return x - y;
}

function multiplicacao (x,y) {
  return x * y;
}

function divisao (x,y) {
  if (y === 0) {
    return 'Inválido';
  }
  return x / y;
}

function limpar () {
  valorAtual = '';
  valorAnterior = '';
  operador = '';
  visor.textContent = 0;
}

// Main
let valorAtual = '';
let valorAnterior = '';
let resultado;
let operador;
let contaFinalizada;

for (let i = 0; i < numeros.length; i++) {
  
  numeros[i].addEventListener('click', function (e) {
    if (contaFinalizada) {
      limpar();
      contaFinalizada = false;
    }
    valorAtual += (e.target.textContent);
    visor.textContent = valorAtual;
  })
}

ponto.addEventListener('click', function () {
  if (!valorAtual.includes('.')) {
    valorAtual += '.';
    visor.textContent = valorAtual;
  }
})

for (let i = 0; i < operacao.length; i++) {
  operacao[i].addEventListener('click', function (e) {
    contaFinalizada = false;
    valorAnterior = Number(valorAtual);
    valorAtual = '';
    operador = e.target.textContent;
    visor.textContent = operador;
  })
}

result.addEventListener('click', function () {
  valorAtual = Number(valorAtual);
  if (operador === '+') {
    resultado = soma(valorAnterior, valorAtual);
  } 
  else if (operador === '-') {
    resultado = subtracao(valorAnterior, valorAtual);
  }
  else if (operador === 'x') {
    resultado = multiplicacao(valorAnterior, valorAtual);
  }
  else if (operador === '/') {
    resultado = divisao(valorAnterior, valorAtual)
  }
  visor.textContent = resultado;
  valorAtual = resultado;
  operador = '';
  contaFinalizada = true;
})

ac.addEventListener('click', limpar)

ce.addEventListener('click', function () {
  valorAtual = valorAtual.slice(0, -1); 
  if (valorAtual === '') {
    visor.textContent = 0;
  }
  else {
    visor.textContent = valorAtual;
  }
})