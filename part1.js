// Stage 1: Lone Bouncing Particle

const canvas1 = document.getElementById("particleCanvas");
const ctx1 = canvas1.getContext("2d");

function resizeCanvas1() {
  canvas1.width = window.innerWidth * 0.9;
  canvas1.height = window.innerHeight * 0.6;
}
resizeCanvas1();
window.addEventListener("resize", resizeCanvas1);

class Particle1 {
  constructor(x, y, radius, color, dx, dy) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.color = color;
    this.dx = dx;
    this.dy = dy;
  }

  draw() {
    ctx1.beginPath();
    ctx1.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx1.fillStyle = this.color;
    ctx1.fill();
  }

  update() {
    // Edge detection
    if (this.x + this.radius > canvas1.width || this.x - this.radius < 0) {
      this.dx = -this.dx;
    }
    if (this.y + this.radius > canvas1.height || this.y - this.radius < 0) {
      this.dy = -this.dy;
    }

    this.x += this.dx;
    this.y += this.dy;

    this.draw();
  }
}

const loneParticle = new Particle1(
  canvas1.width / 2,
  canvas1.height / 2,
  20,
  "#ffbf69",
  3,
  2.5
);

function animate1() {
  requestAnimationFrame(animate1);
  ctx1.clearRect(0, 0, canvas1.width, canvas1.height);
  loneParticle.update();
}

animate1();
