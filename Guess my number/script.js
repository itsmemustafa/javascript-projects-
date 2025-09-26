'use strict';

//set the secret number as random between 1-20 to guess it
let secretNumber = Math.trunc(Math.random() * 20);

let score = Number(document.querySelector('.score').textContent);

let highscore = 0;


let displayMessage=function(message)
{ 
     document.querySelector('.message').textContent = message;
}

const check_number = function () {
  const guess = Number(document.querySelector('.guess').value);
  if(score!==0)
  {if (!guess) {
    displayMessage('⛔ No number ');
  }
   else if (guess === secretNumber) {
    //set message to correct
    displayMessage('🏆 correct number 🤝 ');
    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number').style.width = '30rem';
 

    // check if the current score higher then top score if it set the score as topscore
    if (score >= Number(document.querySelector('.highscore').textContent)) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }

    document.querySelector('.number').textContent = secretNumber;
  }
   else  if (guess !== secretNumber) {
      displayMessage(guess>secretNumber?' to high ↗️':'to low ↘️')
      score--;
      document.querySelector('.score').textContent = score;
   
    }}
    else{displayMessage('you lost the game 💔')
    document.querySelector('body').style.backgroundColor="#db382c";}
  
};

const reset = function () {
    secretNumber = Math.trunc(Math.random() * 20);
displayMessage('Start guessing...');
  score = 20;
  document.querySelector('.score').textContent = score;
  document.querySelector('.guess').value='';
  document.querySelector('.number').textContent='?'
  document.querySelector('body').style.backgroundColor='#222'
  document.querySelector('.number').style.width='15rem'
};




document.querySelector('.check').addEventListener('click', check_number);

document.querySelector('.again').addEventListener('click',reset);