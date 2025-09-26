'use strict';

let player1 = document.querySelector('.player--0');
let player2 = document.querySelector('.player--1');

let score_1 = document.querySelector('#score--0');
let score_2 = document.querySelector('#score--1');

let current_1 = document.querySelector('#current--0');
let current_2 = document.querySelector('#current--1');

let dice_image = document.querySelector('.dice');

const hold_btn = document.querySelector('.btn--hold');

const roll_btn = document.querySelector('.btn--roll');

const newGame_btn = document.querySelector('.btn--new');

const howToPlayBtn = document.querySelector('.btn--how-to-play-small');
const modal = document.querySelector('.modal');
const closeModal = document.querySelector('.close-modal');

let current_score = 0;
let player_turn = 1;

// generate random dice
function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

//switch player function
const switch_player = function () {
  if (player_turn === 1) {
    player_turn = 2;
    current_1.textContent = '0';
    player1.classList.remove('player--active');
    player2.classList.add('player--active');
  } else {
    player_turn = 1;
    current_2.textContent = '0';
    player2.classList.remove('player--active');
    player1.classList.add('player--active');
  }
};

//check for winner >100
const check_winner = function () {
  if (Number(score_1.textContent) >= 100) {
    player1.classList.add('player--winner');
    hold_btn.disabled = true;
    roll_btn.disabled = true;
  } else if (Number(score_2.textContent) >= 100) {
    player2.classList.add('player--winner');
    hold_btn.disabled = true;
    roll_btn.disabled = true;
  }
};

roll_btn.addEventListener('click', function () {
  let random_dice = rollDice();
  dice_image.src = `img/dice-${random_dice}.png`;

  if (random_dice != 1) {
    current_score = random_dice;

    if (player_turn === 1) {
      current_1.textContent = String(
        Number(current_1.textContent) + current_score
      );
    } else if (player_turn === 2) {
      current_2.textContent = String(
        Number(current_2.textContent) + current_score
      );
    }
  } else {
    switch_player();
  }
});

hold_btn.addEventListener('click', function () {
  if (player_turn === 1) {
    score_1.textContent = String(
      Number(score_1.textContent) + Number(current_1.textContent)
    );
    current_1.textContent = '0';
  } else {
    score_2.textContent = String(
      Number(score_2.textContent) + Number(current_2.textContent)
    );
    current_2.textContent = '0';
  }
  check_winner();
  switch_player();
});

newGame_btn.addEventListener('click', function () {
  player_turn = 1;
  current_score = 0;
  score_1.textContent = '0';
  score_2.textContent = '0';
  current_1.textContent = '0';
  current_2.textContent = '0';
  player1.classList.add('player--active');
  player2.classList.remove('player--active');
  player1.classList.remove('player--winner');
  player2.classList.remove('player--winner');
  hold_btn.disabled = false;
  roll_btn.disabled = false;
  dice_image.src = 'img/dice-1.png';
});

howToPlayBtn.addEventListener('click', function () {
  modal.classList.remove('hidden');
});

closeModal.addEventListener('click', function () {
  modal.classList.add('hidden');
});

window.addEventListener('click', function (event) {
  if (event.target === modal) {
    modal.classList.add('hidden');
  }
});
