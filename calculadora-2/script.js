'use strict';

const visor = document.querySelector('.visor');
const numero = document.querySelectorAll('.numero');
const operacao = document.querySelectorAll('.operador');
const resultado = document.querySelector('.resultado');
const ponto = document.querySelector('.ponto');
const ce = document.querySelector('.ce');
const ac = document.querySelector('.ac');

function soma (x, y) {
  return x + y;
}

function subtracao (x,y) {
  return x - y;
}

function multiplicacao (x,y) {
  return x * y;
}

function divisao (x,y) {
  if (y === 0) {
    return 'Inválido';
  }
  else {
    return x / y;
  }
}

function tela (variavel) {
  visor.textContent = variavel;
}

let valorAtual = '';
let valorAntigo;
let operador;
let result;
let contaFeita;

for (let i = 0; i < numero.length; i++) {
  numero[i].addEventListener('click', function (e) {
    if (contaFeita) {
      valorAtual = '';
      operador = '';
    }
    valorAtual += e.target.textContent;
    contaFeita = false;
    tela(valorAtual);
  })
}

for (let i = 0; i < operacao.length; i++) {
  operacao[i].addEventListener('click', function (e) {
    operador = e.target.textContent;
    
    if (contaFeita) {
      valorAntigo = result;
      contaFeita = false;
    }
    else {
      valorAntigo = Number(valorAtual);
    }
    valorAtual = '';
    tela(operador);
  })
}

ponto.addEventListener('click', function () {
  if (!valorAtual.includes('.')) {
    valorAtual += '.';
    tela(valorAtual);
  }
})

resultado.addEventListener('click', function () {
  valorAtual = Number(valorAtual);
  if (operador === '+') {
    result = soma(valorAntigo, valorAtual);
  }
  else if (operador === '-') {
    result = subtracao(valorAntigo, valorAtual);
  }
  else if (operador === 'x') {
    result = multiplicacao(valorAntigo, valorAtual);
  }
  else if (operador === '/') {
    result = divisao(valorAntigo, valorAtual);
  }
  tela(result);
  valorAtual = result;
  contaFeita = true;
})

ce.addEventListener('click', function () {
  valorAtual = valorAtual.slice(0, -1);
  tela(valorAtual);
})

ac.addEventListener('click', function () {
  valorAtual = '';
  result = '';
  tela(0);
  operador = '';
})


