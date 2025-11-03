// Canvas Clock (refactored from W3Schools clock, made responsive & recolored)
/* How responsiveness works:
   1) We size the canvas in CSS with vmin.
   2) On load & resize, we set canvas.width/height to the *actual* CSS pixel size,
      so drawings are crisp and scale with the viewport.
*/

document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('clock');
  const ctx = canvas.getContext('2d');

  function syncCanvasToCSS() {
    // Get the CSS-rendered size
    const displaySize = Math.min(canvas.clientWidth, canvas.clientHeight);
    // Set internal pixel size to match (for sharpness)
    canvas.width = displaySize;
    canvas.height = displaySize;
  }

  function drawClock() {
    const radius = canvas.height / 2;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Move 0,0 to center
    ctx.save();
    ctx.translate(radius, radius);

    drawFace(ctx, radius * 0.95);
    drawNumbers(ctx, radius * 0.85);
    drawTicks(ctx, radius * 0.9);
    drawTime(ctx, radius * 0.9);

    ctx.restore();
  }

  // Clock face (add color ring & subtle gloss)
  function drawFace(ctx, r) {
    // Outer ring (non black/white color)
    const ringColor = '#ff7a59'; // coral/orange
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = 'transparent';
    ctx.fill();

    ctx.lineWidth = Math.max(4, r * 0.03);
    ctx.strokeStyle = ringColor;
    ctx.stroke();

    // Center hub
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.04, 0, Math.PI * 2);
    ctx.fillStyle = '#083a5c'; // deep teal
    ctx.fill();
  }

  // Hour numbers
  function drawNumbers(ctx, r) {
    ctx.fillStyle = '#083a5c';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.font = `${Math.round(r * 0.18)}px system-ui, -apple-system, Segoe UI, Roboto, Arial`;
    for (let num = 1; num <= 12; num++) {
      const ang = (num * Math.PI) / 6;
      ctx.rotate(ang);
      ctx.translate(0, -r);
      ctx.rotate(-ang);
      ctx.fillText(num.toString(), 0, 0);
      ctx.rotate(ang);
      ctx.translate(0, r);
      ctx.rotate(-ang);
    }
  }

  // Minute/second ticks
  function drawTicks(ctx, r) {
    for (let i = 0; i < 60; i++) {
      const ang = (i * Math.PI) / 30;
      ctx.save();
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(0, -r);
      const len = i % 5 === 0 ? r * 0.12 : r * 0.06;
      ctx.lineTo(0, -(r - len));
      ctx.lineWidth = i % 5 === 0 ? Math.max(3, r * 0.015) : Math.max(1, r * 0.007);
      ctx.strokeStyle = i % 5 === 0 ? '#083a5c' : 'rgba(8, 58, 92, 0.6)';
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawTime(ctx, r) {
    const now = new Date();
    let hour = now.getHours();
    let minute = now.getMinutes();
    let second = now.getSeconds();

    // Hour hand
    hour = hour % 12;
    const hourPos = (hour * Math.PI) / 6 + (minute * Math.PI) / (6 * 60) + (second * Math.PI) / (360 * 60);
    drawHand(ctx, hourPos, r * 0.5, Math.max(6, r * 0.03), '#083a5c');

    // Minute hand
    const minutePos = (minute * Math.PI) / 30 + (second * Math.PI) / (30 * 60);
    drawHand(ctx, minutePos, r * 0.75, Math.max(4, r * 0.02), '#083a5c');

    // Second hand (accent color)
    const secondPos = (second * Math.PI) / 30;
    drawHand(ctx, secondPos, r * 0.8, Math.max(2, r * 0.01), '#ff7a59');

    // Center cap
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.02, 0, Math.PI * 2);
    ctx.fillStyle = '#ff7a59';
    ctx.fill();
  }

  function drawHand(ctx, pos, length, width, color) {
    ctx.beginPath();
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.strokeStyle = color;
    ctx.moveTo(0, 0);
    ctx.rotate(pos);
    ctx.lineTo(0, -length);
    ctx.stroke();
    ctx.rotate(-pos);
  }

  // Initialize + keep sharp on resize
  function init() {
    syncCanvasToCSS();
    drawClock();
  }

  window.addEventListener('resize', () => {
    syncCanvasToCSS();
    drawClock();
  });

  init();
  // Tick once per second
  setInterval(drawClock, 1000);
});
