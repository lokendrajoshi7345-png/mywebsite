// Popup Close

function closePopup(){
  document.getElementById("popup").style.display = "none";
}

// Music

const music = document.getElementById("birthdayMusic");

function toggleMusic(){

  if(music.paused){
    music.play();
  }
  else{
    music.pause();
  }
}

// Countdown Timer
// Change Birthday Date Here

// const birthday = new Date("2026-12-31 00:00:00").getTime();

// setInterval(() => {

//   const now = new Date().getTime();

//   const distance = birthday - now;

//   const days = Math.floor(distance / (1000 * 60 * 60 * 24));

//   const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

//   const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

//   const seconds = Math.floor((distance % (1000 * 60)) / 1000);

//   document.getElementById("timer").innerHTML =
//     days + " Days " +
//     hours + " Hours " +
//     minutes + " Minutes " +
//     seconds + " Seconds ";

// },1000);


// Simple Confetti Effect

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = [];

for(let i = 0; i < 150; i++){

  confetti.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 6 + 2,
    d: Math.random() * 150
  });
}

function drawConfetti(){

  ctx.clearRect(0,0,canvas.width,canvas.height);

  ctx.fillStyle = "white";

  confetti.forEach((c,i)=>{

    ctx.beginPath();

    ctx.arc(c.x,c.y,c.r,0,Math.PI*2,true);

    ctx.fill();

    c.y += Math.cos(c.d) + 1;

    if(c.y > canvas.height){
      c.y = -10;
    }
  });

  requestAnimationFrame(drawConfetti);
}

drawConfetti();