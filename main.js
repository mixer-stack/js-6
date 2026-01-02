//1
setTimeout(() => {
  console.log("message in 3 sec");
}, 3000);

function greetUser(name) {
  setTimeout(() => {
    console.log(`Hi, ${name}!`);
  }, 2000);
}
greetUser("Анна");
// 2
let countUp = 1;
const intervalUp = setInterval(() => {
  console.log("counter:", countUp);
  if (countUp === 10) clearInterval(intervalUp);
  countUp++;
}, 1000);

let countDown = 10;
const intervalDown = setInterval(() => {
  if (countDown === 0) {
    console.log("Start!");
    clearInterval(intervalDown);
  } else {
    console.log("back count:", countDown);
  }
  countDown--;
}, 1000);
// 3
const now = new Date();
const currentDate =
  String(now.getDate()).padStart(2, "0") + "." +
  String(now.getMonth() + 1).padStart(2, "0") + "." +
  now.getFullYear();

console.log("now date:", currentDate);

function getAge(birthYear) {
  return new Date().getFullYear() - birthYear;
}
console.log("age:", getAge(2005));

function daysToNewYear() {
  const now = new Date();
  const newYear = new Date(now.getFullYear() + 1, 0, 1);
  const diff = newYear - now;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
console.log("days to new year:", daysToNewYear());

// 4
function random1to100() {
  return Math.floor(Math.random() * 100) + 1;
}
console.log("rand 1-100:", random1to100());

function diceRoll() {
  return Math.floor(Math.random() * 6) + 1;
}
console.log("cube roll:", diceRoll());

function maxOfThree(a, b, c) {
  return Math.max(a, b, c);
}
console.log("max:", maxOfThree(5, 12, 8));

// 5
function countdownToDate(targetDate) {
  const timer = setInterval(() => {
    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) {
      console.log("time is up!");
      clearInterval(timer);
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    console.log(
      `+: ${days} days ${hours} hours ${minutes} min ${seconds} sec`
    );
  }, 1000);
}

countdownToDate(new Date("2026-01-01"));

// 6
setInterval(() => {
  const now = new Date();
  console.log("clock:", now.toLocaleTimeString());
}, 1000);

const blinkText = document.getElementById("blink");
if (blinkText) {
  let isRed = true;
  setInterval(() => {
    blinkText.style.color = isRed ? "red" : "blue";
    isRed = !isRed;
  }, 500);
}