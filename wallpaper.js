(function () {
  const canvas = document.getElementById('liveWallpaper');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const mouse = { x: -9999, y: -9999, active: false };
  const ripples = [];

  const PALETTE_DARK = [
    'rgba(6, 182, 212, 0.9)',   // Cyan
    'rgba(99, 102, 241, 0.9)',  // Indigo
    'rgba(16, 185, 129, 0.9)',  // Emerald
    'rgba(168, 85, 247, 0.85)', // Violet
    'rgba(245, 158, 11, 0.8)'   // Amber
  ];

  const PALETTE_LIGHT = [
    'rgba(14, 116, 144, 0.65)',
    'rgba(79, 70, 229, 0.65)',
    'rgba(5, 150, 105, 0.65)',
    'rgba(147, 51, 234, 0.6)',
    'rgba(217, 119, 6, 0.55)'
  ];

  const ORBS = [
    { x: 0.18, y: 0.22, r: 340, vx: 0.00018, vy: 0.00012, color: 'rgba(6, 182, 212, 0.16)' },
    { x: 0.82, y: 0.28, r: 380, vx: -0.00014, vy: 0.00016, color: 'rgba(139, 92, 246, 0.16)' },
    { x: 0.52, y: 0.78, r: 360, vx: 0.00012, vy: -0.00015, color: 'rgba(16, 185, 129, 0.14)' },
    { x: 0.25, y: 0.72, r: 280, vx: -0.00016, vy: -0.0001, color: 'rgba(59, 130, 246, 0.13)' }
  ];

  let nodes = [];

  function isDark() {
    return document.documentElement.getAttribute('data-theme') !== 'light';
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initNodes();
  }

  function initNodes() {
    const count = Math.min(72, Math.max(32, Math.floor((width * height) / 22000)));
    nodes = [];
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: 1.6 + Math.random() * 2.1,
        colorIdx: i % PALETTE_DARK.length,
        pulse: Math.random() * Math.PI * 2
      });
    }
  }

  function drawOrbs(dark) {
    const alphaScale = dark ? 1 : 0.48;
    for (const orb of ORBS) {
      orb.x += orb.vx;
      orb.y += orb.vy;
      if (orb.x < 0.05 || orb.x > 0.95) orb.vx *= -1;
      if (orb.y < 0.05 || orb.y > 0.95) orb.vy *= -1;

      const cx = orb.x * width;
      const cy = orb.y * height;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, orb.r);
      const baseColor = orb.color.replace(/[\d.]+\)$/, (m) => `${(parseFloat(m) * alphaScale).toFixed(3)})`);
      grad.addColorStop(0, baseColor);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, orb.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawGrid(dark) {
    const step = 64;
    ctx.strokeStyle = dark ? 'rgba(148, 163, 184, 0.045)' : 'rgba(15, 23, 42, 0.035)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x < width; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = 0; y < height; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();
  }

  function animate() {
    const dark = isDark();
    const palette = dark ? PALETTE_DARK : PALETTE_LIGHT;

    ctx.clearRect(0, 0, width, height);
    drawGrid(dark);
    drawOrbs(dark);

    // Update and draw nodes
    const maxDist = 145;
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.pulse += 0.03;
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;

      if (mouse.active) {
        const dx = mouse.x - n.x;
        const dy = mouse.y - n.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 170 && dist > 1) {
          n.x += (dx / dist) * 0.35;
          n.y += (dy / dist) * 0.35;
        }
      }

      // Connect nearby nodes
      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dx = n.x - m.x;
        const dy = n.y - m.y;
        const dist = Math.hypot(dx, dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * (dark ? 0.28 : 0.18);
          const grad = ctx.createLinearGradient(n.x, n.y, m.x, m.y);
          grad.addColorStop(0, palette[n.colorIdx].replace(/[\d.]+\)$/, `${alpha.toFixed(3)})`));
          grad.addColorStop(1, palette[m.colorIdx].replace(/[\d.]+\)$/, `${alpha.toFixed(3)})`));
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }

      // Connect to mouse cursor
      if (mouse.active) {
        const mdx = mouse.x - n.x;
        const mdy = mouse.y - n.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 180) {
          const alpha = (1 - mdist / 180) * 0.45;
          ctx.strokeStyle = palette[n.colorIdx].replace(/[\d.]+\)$/, `${alpha.toFixed(3)})`);
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      // Draw glowing node
      const r = n.radius + Math.sin(n.pulse) * 0.45;
      ctx.fillStyle = palette[n.colorIdx];
      ctx.beginPath();
      ctx.arc(n.x, n.y, Math.max(0.8, r), 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw click ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += 3.5;
      rp.alpha -= 0.018;
      if (rp.alpha <= 0) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = `rgba(6, 182, 212, ${rp.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  });
  window.addEventListener('mouseleave', () => {
    mouse.active = false;
  });
  window.addEventListener('click', (e) => {
    if (e.target.closest('button, a, input, .modal-dialog, .cmd-dialog')) return;
    ripples.push({ x: e.clientX, y: e.clientY, r: 6, alpha: 0.55 });
  });

  resize();
  animate();
})();
