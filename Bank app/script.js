'use strict';

// BANKIST APP

const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 455.23, -306.5, 25000, -642.21, -133.9, 79.97, 1300],
  interestRate: 1.2, // %
  pin: 1111,

  movementsDates: [
    '2019-11-18T21:31:17.178Z',
    '2019-12-23T07:42:02.383Z',
    '2020-01-28T09:15:04.904Z',
    '2020-04-01T10:17:24.185Z',
    '2020-05-08T14:11:59.604Z',
    '2020-05-27T17:01:17.194Z',
    '2020-07-11T23:36:17.929Z',
    '2020-07-12T10:51:36.790Z',
  ],
  currency: 'EUR',
  locale: 'pt-PT', // de-DE
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,

  movementsDates: [
    '2019-11-01T13:15:33.035Z',
    '2019-11-30T09:48:16.867Z',
    '2019-12-25T06:04:23.907Z',
    '2020-01-25T14:18:46.235Z',
    '2020-02-05T16:33:06.386Z',
    '2020-04-10T14:43:26.374Z',
    '2020-06-25T18:49:59.371Z',
    '2020-07-26T12:01:20.894Z',
  ],
  currency: 'USD',
  locale: 'en-US',
};

const accounts = [account1, account2];

('use strict');

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES

const currencies = new Map([
  ['USD', 'United States dollar'],
  ['EUR', 'Euro'],
  ['GBP', 'Pound sterling'],
]);

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

/////////////////////////////////////////////////

//event handlers:

//global
let currentUser, timer;

//create formated date :
const formatedDate = date => {
  const day = `${date.getDate()}`.padStart(2, 0);
  const month = `${date.getMonth() + 1}`.padStart(2, 0);
  const year = date.getFullYear();
  return `${day}/${month}/${year}  `;
};
// create a function to display all movements in the app
const displaymovments = function (acc, sort = false) {
  //empty the container first
  containerMovements.innerHTML = '';

  const combiinedMovsDates = acc.movements.map((mov, i) => ({
    movement: mov,
    movementdate: acc.movementsDates.at(i),
  }));

  if (sort) combiinedMovsDates.sort((a, b) => a.movement - b.movement);

  combiinedMovsDates.forEach(function (obj, i) {
    const { movement, movementdate } = obj;
    const type = movement > 0 ? 'deposit' : 'withdrawal';
    const date = new Date(movementdate);

    const displaydate = formatedDate(date);
    const html = `  <div class="movements__row">
          <div class="movements__type movements__type--${type}">${
      i + 1
    } ${type}</div>
          <div class="movements__date">${displaydate}</div>
          <div class="movements__value">${movement}$</div>
        </div>`;

    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};

//comparing the usernames

// new property called username that contain first letter of each name
const createUserName = function (accs) {
  accs.forEach(function (acc) {
    acc.UserName = acc.owner
      .toLocaleLowerCase()
      .split(' ')
      .map(name => name[0])
      .join('');
  });
};

createUserName(accounts);

// calculate balance
const calPrintBalance = function (acc) {
  acc.balance = acc.movements.reduce(function (acc, cur) {
    return acc + cur;
  }, 0);
  labelBalance.textContent = `${acc.balance}$`;
};

// calculate all deposit (in) & withdrawal(out) & interest :
const calcDisplaysummary = function (movements, interestRate) {
  const incomes = movements
    .filter(mov => mov > 0)
    .reduce((acc, mov) => acc + mov, 0);
  const outcomes = movements
    .filter(mov => mov < 0)
    .reduce((acc, mov) => acc + mov, 0);

  const interest = movements
    .filter(mov => mov > 0)
    .map(deposits => (deposits * interestRate) / 100)
    .reduce((acc, mov) => acc + mov, 0);

  labelSumIn.textContent = `${incomes}$`;

  labelSumOut.textContent = `${Math.abs(outcomes)}$`;

  labelSumInterest.textContent = `${interest}$`;
};

//DATES:
const now = new Date();
const day = `${now.getDate()}`.padStart(2, 0);
const month = `${now.getMonth() + 1}`.padStart(2, 0);
const year = now.getFullYear();
const hour = now.getHours();
const min = now.getMinutes();
alert(
  'NOTE: To log in, you can use:\n- Username: js, PIN: 1111 (Jonas Schmedtmann)\n- Username: jd, PIN: 2222 (Jessica Davis)'
);

labelDate.textContent = `${day}/${month}/${year}  ${hour}:${min}`;

btnLogin.addEventListener('click', function (e) {
  e.preventDefault();
  currentUser = accounts.find(
    account => account.UserName === inputLoginUsername.value
  );

  // Check if user exists and pin matches
  if (currentUser && currentUser.pin === Number(inputLoginPin.value)) {
    //print welcome
    labelWelcome.textContent = `Welcome back, ${currentUser.owner}`;



    // show the app
    containerApp.style.opacity = '1';

    //display movements
    displaymovments(currentUser);

    //display balance
    calPrintBalance(currentUser);

    //display balance
    calcDisplaysummary(currentUser.movements, currentUser.interestRate);

    //
  } else {
    // Login failed
    alert('Invalid username or pin');
  }

  // Clear input fields
  inputLoginUsername.value = '';
  inputLoginPin.value = '';
  inputLoginPin.blur();
  StartLogoutTimer();
});

// to update the ui after any transaction
function updateUI() {
  //display movements
  displaymovments(currentUser);

  //display balance
  calPrintBalance(currentUser);

  //display balance
  calcDisplaysummary(currentUser.movements, currentUser.interestRate);
}

//transfer mony :

btnTransfer.addEventListener('click', function (e) {
  e.preventDefault();

  const amount = Number(inputTransferAmount.value);
  const reciveAcc = accounts.find(
    acc => acc.UserName === inputTransferTo.value
  );

  if (
    amount > 0 &&
    reciveAcc &&
    currentUser.balance >= amount &&
    reciveAcc.UserName !== currentUser.UserName
  ) {
    currentUser.movements.push(-amount);
    reciveAcc.movements.push(amount);
    reciveAcc.movementsDates.push(new Date().toISOString());
    currentUser.movementsDates.push(new Date().toISOString());

    updateUI();

    //reset the timer :
    clearInterval();
  }
});

//request a loan :
btnLoan.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = Math.round(Number(inputLoanAmount.value));

  if (amount > 0 && currentUser.movements.some(mov => mov >= amount * 0.1)) {
    currentUser.movements.push(amount);
    currentUser.movementsDates.push(new Date().toISOString());
    updateUI();
  }
});

//close account :

btnClose.addEventListener('click', function (e) {
  e.preventDefault();

  console.log(inputClosePin.value);
  if (
    inputCloseUsername.value === currentUser.UserName &&
    Number(inputClosePin.value) === currentUser.pin
  ) {
    const index = accounts.findIndex(
      UserName => inputCloseUsername.value === currentUser.UserName
    );
    //delete account
    accounts.splice(index, 1);
    // hide UI
    containerApp.style.opacity = 0;
  }

  inputCloseUsername.value = '';
  inputClosePin.value = '';
});

//sort button functionality :

let sorted = false;
btnSort.addEventListener('click', function (e) {
  e.preventDefault();
  displaymovments(currentUser, !sorted);
  sorted = !sorted;
});

//timer
const StartLogoutTimer = function () {
  const tick = function () {
    const min = String(Math.trunc(time / 60)).padStart(2, 0);
    const sec = String(time % 60).padStart(2, 0);

    // In each call, print the remaining time to UI
    labelTimer.textContent = `${min}:${sec}`;

    // When 0 seconds, stop timer and log out user
    if (time === 0) {
      clearInterval(timer);
      labelWelcome.textContent = 'Log in to get started';
      containerApp.style.opacity = 0;
    }

    // Decrease 1s
    time--;
  };

  // Set time to 5 minutes
  let time = 120;

  // Call the timer every second
  tick();
  const timer = setInterval(tick, 1000);

  return timer;
};
