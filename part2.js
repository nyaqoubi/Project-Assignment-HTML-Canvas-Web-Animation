// Stage 2: Swarm of Particles

const canvas2 = document.getElementById("particleCanvas");
const ctx2 = canvas2.getContext("2d");

function resizeCanvas2() {
  canvas2.width = window.innerWidth * 0.9;
  canvas2.height = window.innerHeight * 0.6;
}
resizeCanvas2();
window.addEventListener("resize", resizeCanvas2);

class Particle2 {
  constructor(x, y, radius, color, dx, dy) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.color = color;
    this.dx = dx;
    this.dy = dy;
  }

  draw() {
    ctx2.beginPath();
    ctx2.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx2.fillStyle = this.color;
    ctx2.fill();
  }

  update() {
    if (this.x + this.radius > canvas2.width || this.x - this.radius < 0) {
      this.dx = -this.dx;
    }
    if (this.y + this.radius > canvas2.height || this.y - this.radius < 0) {
      this.dy = -this.dy;
    }

    this.x += this.dx;
    this.y += this.dy;
    this.draw();
  }
}

const colors2 = ["#ffbf69", "#ff9f1c", "#2ec4b6", "#e71d36", "#cbf3f0"];
let particles2 = [];

function initParticles2(count) {
  particles2 = [];
  for (let i = 0; i < count; i++) {
    const radius = Math.random() * 10 + 5;
    const x = Math.random() * (canvas2.width - radius * 2) + radius;
    const y = Math.random() * (canvas2.height - radius * 2) + radius;
    const color = colors2[Math.floor(Math.random() * colors2.length)];
    const dx = (Math.random() - 0.5) * 4;
    const dy = (Math.random() - 0.5) * 4;
    particles2.push(new Particle2(x, y, radius, color, dx, dy));
  }
}

initParticles2(100);

function animate2() {
  requestAnimationFrame(animate2);
  ctx2.clearRect(0, 0, canvas2.width, canvas2.height);
  particles2.forEach(p => p.update());
}

animate2();
