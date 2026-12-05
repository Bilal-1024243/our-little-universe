// START THE UNIVERSE
const startButton = document.getElementById("startButton");
const welcome = document.querySelector(".welcome");
const universe = document.getElementById("universe");
const unlockDate = new Date("2026-12-29T00:00:00+01:00");
let heartInterval = null;
function checkUnlock() {
   const unlocked = new Date() >= unlockDate;
   startButton.disabled = !unlocked;
   startButton.textContent = unlocked
       ? "Enter Our Little Universe ❤️"
       : "Our Universe Is Still Locked 🔒";
}
checkUnlock();
startButton.addEventListener("click", function () {
   if (new Date() < unlockDate) return;
   welcome.style.display = "none";
   universe.style.display = "flex";
// BACKGROUND MUSIC
const music = new Audio("./music.mp3");

music.loop = true;
music.volume = 1;
music.preload = "auto"

music.play().catch(function(error) {
    console.log("Music error:", error);
});
   if (heartInterval === null) {
       createHeart();
       heartInterval = setInterval(createHeart, 700);
   }
});

// FLOATING HEARTS
function createHeart() {
   const heart = document.createElement("div");
   heart.className = "heart";
   heart.textContent = "♥";
   heart.style.left = Math.random() * 100 + "vw";
   heart.style.animationDuration = (5 + Math.random() * 5) + "s";
   heart.style.fontSize = (15 + Math.random() * 25) + "px";
   universe.appendChild(heart);
   setTimeout(function () {
       heart.remove();
   }, 11000);
}

// COUNTDOWN
function updateCountdown() {
   const birthday = new Date("2026-12-31T00:00:00+01:00").getTime();
   const now = Date.now();
   const distance = birthday - now;
   if (distance <= 0) {
       document.getElementById("timer").innerHTML =
           "HAPPY BIRTHDAY, MAMA! ❤️";
       return;
   }
   document.getElementById("days").textContent =
       Math.floor(distance / (1000 * 60 * 60 * 24));
   document.getElementById("hours").textContent =
       Math.floor((distance / (1000 * 60 * 60)) % 24);
   document.getElementById("minutes").textContent =
       Math.floor((distance / (1000 * 60)) % 60);
   document.getElementById("seconds").textContent =
       Math.floor((distance / 1000) % 60);
}
updateCountdown();
setInterval(updateCountdown, 1000);

// REASONS I LOVE YOU
const loveMessages = [
   "I love the way you make my heart feel at home. ❤️",
   "I love your smile, even when I am miles away.",
   "You make ordinary moments feel special.",
   "I love how you are simply you, Mama. 🥹",
   "Distance cannot change what you mean to me.",
   "You are one of the sweetest parts of my life.",
   "I would still choose you, again and again. ❤️"
];
const loveButton = document.getElementById("loveButton");
const loveMessage = document.getElementById("loveMessage");
let lastMessage = -1;
loveButton.addEventListener("click", function () {
   let randomIndex;
   do {
       randomIndex = Math.floor(Math.random() * loveMessages.length);
   } while (randomIndex === lastMessage);
   lastMessage = randomIndex;
   loveMessage.textContent = loveMessages[randomIndex];
   loveMessage.style.display = "block";
});

// SIMPLE LOVE LETTER
const letterButton = document.getElementById("letterButton");
const letterContent = document.getElementById("letterContent");
letterButton.addEventListener("click", function () {
   const opening = letterContent.style.display !== "block";
   letterContent.style.display = opening ? "block" : "none";
   letterButton.textContent = opening
       ? "Close Your Letter ❤️"
       : "Open Your Letter ❤️";
});

// ENVELOPE LOVE LETTER
const heartLetterButton = document.getElementById("heartLetterButton");
const envelope = document.querySelector(".envelope");
const heartLetterContent = document.getElementById("heartLetterContent");
heartLetterButton.addEventListener("click", function () {
   const opening = heartLetterContent.style.display !== "block";
   heartLetterContent.style.display = opening ? "block" : "none";
   envelope.classList.toggle("open", opening);
   heartLetterButton.textContent = opening
       ? "Close My Letter ❤️"
       : "Open My Letter ❤️";
});

// CONFETTI
function createConfetti() {
   const colors = ["#ff4d6d", "#ffd166", "#ffffff", "#c77dff", "#ff85a1"];
   for (let i = 0; i < 120; i++) {
       const piece = document.createElement("div");
       piece.style.position = "fixed";
       piece.style.left = Math.random() * 100 + "vw";
       piece.style.top = "-15px";
       piece.style.width = "8px";
       piece.style.height = "12px";
       piece.style.backgroundColor =
           colors[Math.floor(Math.random() * colors.length)];
       piece.style.borderRadius = "2px";
       piece.style.zIndex = "9999";
       piece.style.pointerEvents = "none";
       document.body.appendChild(piece);
       const fall = piece.animate(
           [
               { transform: "translateY(0) rotate(0deg)", opacity: 1 },
               {
                   transform: `translateY(${window.innerHeight + 30}px) rotate(${Math.random() * 720}deg)`,
                   opacity: 0
               }
           ],
           {
               duration: 2500 + Math.random() * 2500,
               easing: "linear"
           }
       );
       fall.onfinish = function () {
           piece.remove();
       };
   }
}

// FINAL BIRTHDAY SURPRISE
const surpriseButton = document.getElementById("surpriseButton");
const birthdayMessage = document.getElementById("birthdayMessage");
surpriseButton.addEventListener("click", function () {
   birthdayMessage.style.display = "block";
   birthdayMessage.classList.add("show");
   surpriseButton.style.display = "none";
   createConfetti();
});
