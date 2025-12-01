// Extra Credit: Different animation on 2nd page
const canvasE = document.getElementById("extraCanvas");
const ctxE = canvasE.getContext("2d");

function resizeCanvasE() {
  canvasE.width = window.innerWidth * 0.9;
  canvasE.height = window.innerHeight * 0.6;
}
resizeCanvasE();
window.addEventListener("resize", resizeCanvasE);

let angle = 0;

function animateExtra() {
  requestAnimationFrame(animateExtra);
  ctxE.clearRect(0, 0, canvasE.width, canvasE.height);

  const cx = canvasE.width / 2;
  const cy = canvasE.height / 2;

  // Background glow
  const radGrad = ctxE.createRadialGradient(cx, cy, 10, cx, cy, canvasE.width / 2);
  radGrad.addColorStop(0, "rgba(255,191,105,0.6)");
  radGrad.addColorStop(1, "rgba(0,0,0,0)");
  ctxE.fillStyle = radGrad;
  ctxE.fillRect(0, 0, canvasE.width, canvasE.height);

  // Rotating rings
  for (let i = 0; i < 6; i++) {
    const r = 40 + i * 25;
    const x = cx + Math.cos(angle + i * 0.6) * r;
    const y = cy + Math.sin(angle + i * 0.6) * r;

    ctxE.beginPath();
    ctxE.arc(x, y, 12, 0, Math.PI * 2);
    ctxE.strokeStyle = "#cbf3f0";
    ctxE.lineWidth = 2;
    ctxE.stroke();
  }

  angle += 0.01;
}

animateExtra();
