const startButton = document.getElementById("startButton");
startButton.addEventListener("click", function() {
   document.querySelector(".welcome").style.display = "none";
   document.getElementById("universe").style.display = "flex";
});


























// Create floating hearts
function createHeart() {
   const heart = document.createElement("div");
   heart.classList.add("heart");
   heart.textContent = "\u2665";
   heart.style.left = Math.random() * 100 + "vw";
   heart.style.animationDuration = (5 + Math.random() * 5) + "s";
   heart.style.fontSize = (15 + Math.random() * 25) + "px";
   document.getElementById("universe").appendChild(heart);
   setTimeout(() => {
       heart.remove();
   }, 10000);
}
// Start floating hearts when the universe opens
startButton.addEventListener("click", function() {
   setInterval(createHeart, 500);
});




















// Birthday countdown
function updateCountdown() {
   const birthday = new Date("2026-12-31T00:00:00+01:00").getTime();
   const now = new Date().getTime();
   const distance = birthday - now;
   if (distance <= 0) {
       document.getElementById("timer").innerHTML = "HAPPY BIRTHDAY, MAMA! ❤️";
       return;
   }
   const days = Math.floor(distance / (1000 * 60 * 60 * 24));
   const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
   const minutes = Math.floor((distance / (1000 * 60)) % 60);
   const seconds = Math.floor((distance / 1000) % 60);
   document.getElementById("days").textContent = days;
   document.getElementById("hours").textContent = hours;
   document.getElementById("minutes").textContent = minutes;
   document.getElementById("seconds").textContent = seconds;
}
updateCountdown();
setInterval(updateCountdown, 1000);





















// Little reasons why I love you

const loveMessages = [

    "I love the way you make my world feel special. ❤️",

    "I love your smile, even when I can't see it.",

    "You make ordinary days feel beautiful.",

    "I love having you in my life, Mama.",

    "You are someone I never want to stop choosing.",

    "Distance cannot change how much you mean to me. 💕",

    "I hope you never forget how precious you are to me."

];

const loveButton = document.getElementById("loveButton");

const loveMessage = document.getElementById("loveMessage");

let lastMessage = -1;

loveButton.addEventListener("click", function() {

    let randomMessage;

    do {

        randomMessage = Math.floor(Math.random() * loveMessages.length);

    } while (randomMessage === lastMessage);

    lastMessage = randomMessage;

    loveMessage.textContent = loveMessages[randomMessage];

});
 



















// Open and close the secret letter
const letterButton = document.getElementById("letterButton");
const letterContent = document.getElementById("letterContent");
letterButton.addEventListener("click", function() {
   if (letterContent.style.display === "none") {
       letterContent.style.display = "block";
       letterButton.textContent = "Close your letter ❤️";
   } else {
       letterContent.style.display = "none";
       letterButton.textContent = "Open your letter ❤️";
   }
});




















































// Birthday surprise
const surpriseButton = document.getElementById("surpriseButton");
const birthdayMessage = document.getElementById("birthdayMessage");
surpriseButton.addEventListener("click", function() {

    birthdayMessage.style.display = "block";

    birthdayMessage.classList.add("show");

    function createConfetti() {}


    surpriseButton.style.display = "none";

});
 





















































// Create birthday confetti

function createConfetti() {

    const colors = ["#ff1493", "#ffd700", "#00e5ff", "#ffffff", "#ff4d6d"];

    for (let i = 0; i < 150; i++) {

        const piece = document.createElement("div");

        piece.style.position = "fixed";

        piece.style.top = "-20px";

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.width = "12px";

        piece.style.height = "18px";

        piece.style.backgroundColor =

            colors[Math.floor(Math.random() * colors.length)];

        piece.style.zIndex = "99999";

        piece.style.pointerEvents = "none";

        document.body.appendChild(piece);

        piece.animate(

            [

                { transform: "translateY(0) rotate(0deg)", opacity: 1 },

                { transform: "translateY(110vh) rotate(720deg)", opacity: 0 }

            ],

            {

                duration: 4000 + Math.random() * 3000,

                easing: "linear"

            }

        );

        setTimeout(() => piece.remove(), 7500);

    }

}
 

 