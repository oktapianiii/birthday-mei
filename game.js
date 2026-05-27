const mei = document.getElementById("mei");
const box = document.getElementById("gameBox");

/* fungsi biar MEI kabur */
mei.addEventListener("mouseover", moveMei);
mei.addEventListener("click", moveMei);

function moveMei() {
  const maxX = box.clientWidth - mei.offsetWidth;
  const maxY = box.clientHeight - mei.offsetHeight;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  mei.style.left = randomX + "px";
  mei.style.top = randomY + "px";
}

/* pindah ke halaman berikutnya */
function nextPage() {
  window.location.href = "birthday.html"; // nanti halaman surprise kamu
}
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = canvas.offsetWidth;
canvas.height = canvas.offsetHeight;

let particles = [];

/* bikin partikel */
function createFirework(x, y) {
  for (let i = 0; i < 30; i++) {
    particles.push({
      x: x,
      y: y,
      angle: Math.random() * 2 * Math.PI,
      speed: Math.random() * 3 + 2,
      radius: Math.random() * 2 + 1,
      life: 100,
      color: getRandomColor()
    });
  }
}

function getRandomColor() {
  const colors = ["#ff7aa2", "#4a90e2", "#ffffff", "#ffb3d1", "#7ecbff"];
  return colors[Math.floor(Math.random() * colors.length)];
}

/* animasi */
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, index) => {
    p.x += Math.cos(p.angle) * p.speed;
    p.y += Math.sin(p.angle) * p.speed;
    p.life--;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();

    if (p.life <= 0) {
      particles.splice(index, 1);
    }
  });

  requestAnimationFrame(animate);
}

/* spawn random fireworks */
setInterval(() => {
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height;
  createFirework(x, y);
}, 800);

animate();

function nextPage() {
  window.location.href = "lanjut.html";
}