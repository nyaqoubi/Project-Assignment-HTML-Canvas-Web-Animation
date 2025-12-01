// Stage 3: Interactive Particle System with Mouse + Resize

const canvas3 = document.getElementById("particleCanvas");
const ctx3 = canvas3.getContext("2d");

const mouse = {
  x: undefined,
  y: undefined
};

const INTERACTION_RADIUS = 60;

function resizeCanvas3() {
  canvas3.width = window.innerWidth * 0.9;
  canvas3.height = window.innerHeight * 0.6;
  initParticles3(150);
}
resizeCanvas3();

window.addEventListener("resize", resizeCanvas3);

window.addEventListener("mousemove", (e) => {
  const rect = canvas3.getBoundingClientRect();
  mouse.x = e.clientX - rect.left;
  mouse.y = e.clientY - rect.top;
});

class Particle3 {
  constructor(x, y, radius, color, dx, dy) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.baseRadius = radius;
    this.maxRadius = radius * 3;
    this.color = color;
    this.dx = dx;
    this.dy = dy;
  }

  draw() {
    ctx3.beginPath();
    ctx3.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx3.fillStyle = this.color;
    ctx3.fill();
  }

  update() {
    if (this.x + this.radius > canvas3.width || this.x - this.radius < 0) {
      this.dx = -this.dx;
    }
    if (this.y + this.radius > canvas3.height || this.y - this.radius < 0) {
      this.dy = -this.dy;
    }

    this.x += this.dx;
    this.y += this.dy;

    // Mouse interaction
    if (mouse.x !== undefined && mouse.y !== undefined) {
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < INTERACTION_RADIUS && this.radius < this.maxRadius) {
        this.radius += 1.2; // grow smoothly
      } else if (this.radius > this.baseRadius) {
        this.radius -= 0.8; // shrink smoothly
      }
    }

    this.draw();
  }
}

const colors3 = ["#ffbf69", "#ff9f1c", "#2ec4b6", "#e71d36", "#cbf3f0"];
let particles3 = [];

function initParticles3(count) {
  particles3 = [];
  for (let i = 0; i < count; i++) {
    const radius = Math.random() * 8 + 4;
    const x = Math.random() * (canvas3.width - radius * 2) + radius;
    const y = Math.random() * (canvas3.height - radius * 2) + radius;
    const color = colors3[Math.floor(Math.random() * colors3.length)];
    const dx = (Math.random() - 0.5) * 3;
    const dy = (Math.random() - 0.5) * 3;
    particles3.push(new Particle3(x, y, radius, color, dx, dy));
  }
}

function animate3() {
  requestAnimationFrame(animate3);
  ctx3.clearRect(0, 0, canvas3.width, canvas3.height);
  particles3.forEach(p => p.update());
}

initParticles3(150);
animate3();
