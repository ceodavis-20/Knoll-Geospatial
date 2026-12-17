/* A made-up business campus, drawn the way a drone model looks. Stands in for a real site in the wireframes.
   KGSite(canvas, () => ({mode, zoom, cx, cy})) -> stop(). Modes: photo, points, mesh, map (straight down). */
(function () {
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, R = (a, b) => a + rnd() * (b - a), pick = (a) => a[Math.floor(rnd() * a.length)];
  const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), css = (c, f) => 'rgb(' + c.map((v) => Math.max(0, Math.min(255, v * f | 0))).join(',') + ')';
  const edge = []; for (let i = 0; i < 64; i++) { const a = i / 64 * Math.PI * 2, r = 1 / Math.pow(Math.pow(Math.abs(Math.cos(a)) / 128, 5) + Math.pow(Math.abs(Math.sin(a)) / 92, 5), 0.2) * (0.97 + 0.05 * Math.sin(i * 2.3) * rnd()); edge.push([Math.cos(a) * r, Math.sin(a) * r]); }
  const inside = (x, y) => { let c = false; for (let i = 0, j = 63; i < 64; j = i++) { const a = edge[i], b = edge[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  const patches = [[-140, -6, 280, 13, '#77756f'], [-18, -100, 13, 200, '#77756f'], [-112, 14, 88, 62, '#6f6e6a'], [14, -78, 100, 26, '#6f6e6a'], [8, 20, 108, 60, '#7d8a55'], [-110, -84, 84, 70, '#8a8f60'], [60, 34, 40, 30, '#34505a']];
  const groundAt = (x, y) => { let c = '#6d7a4a'; for (const p of patches) if (x > p[0] && x < p[0] + p[2] && y > p[1] && y < p[1] + p[3]) c = p[4]; return c; };
  const objs = [];
  const face = (pts, n, c) => ({ pts, n, c: hex(c), dots: [] });
  const fill = (f, k) => { const [a, b, , d] = f.pts; const u = b.map((v, i) => v - a[i]), w = d.map((v, i) => v - a[i]), n = Math.hypot(...u) * Math.hypot(...w) * k; for (let i = 0; i < n; i++) { const s = rnd(), t = rnd(); f.dots.push([a[0] + u[0] * s + w[0] * t, a[1] + u[1] * s + w[1] * t, a[2] + u[2] * s + w[2] * t, R(0.78, 1.16)]); } return f; };
  const box = (x, y, w, d, h, roof, wall, z = 0, k = 1.1) => { const H = z + h, X = x + w, Y = y + d; objs.push({ x: x + w / 2, y: y + d / 2, z, f: [
    face([[x, y, z], [X, y, z], [X, y, H], [x, y, H]], [0, -1, 0], wall), face([[X, y, z], [X, Y, z], [X, Y, H], [X, y, H]], [1, 0, 0], wall),
    face([[X, Y, z], [x, Y, z], [x, Y, H], [X, Y, H]], [0, 1, 0], wall), face([[x, Y, z], [x, y, z], [x, y, H], [x, Y, H]], [-1, 0, 0], wall),
    face([[x, y, H], [X, y, H], [X, Y, H], [x, Y, H]], [0, 0, 1], roof)].map((f) => fill(f, k)) }); };
  box(-98, 26, 58, 34, 13, '#d5cfc2', '#a99f8d'); box(-92, 32, 14, 9, 4, '#8c8a84', '#77756f', 13); box(-66, 44, 9, 7, 3, '#8c8a84', '#77756f', 13); box(-58, 30, 9, 8, 3, '#9a978f', '#77756f', 13);
  box(20, -46, 40, 26, 21, '#b9b4a8', '#8f9ea5'); box(28, -40, 13, 10, 4, '#7f7d77', '#6f6e6a', 21); box(60, -46, 34, 16, 11, '#c9bfa8', '#a08c6c');
  box(-100, -74, 30, 22, 9, '#b06b4a', '#c7b79b'); box(-62, -70, 24, 26, 9, '#b06b4a', '#c7b79b'); box(16, 26, 30, 20, 8, '#5d7f93', '#c2bcae');
  for (let i = 0; i < 5; i++) box(20 + i * 5.6, 52, 4.4, 20, 1.4, '#2d3a52', '#3a3f4a', 0.6, 1.6);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 17; i++) if (rnd() < 0.72) box(18 + i * 5.4, -76 + r * 13, 2.6, 5, 1.7, pick(['#e9e7e1', '#34373b', '#8d2f27', '#5c6f85', '#b9b7b1']), '#4a4d50', 0, 3);
  for (let i = 0; i < 9; i++) if (rnd() < 0.75) box(-106 + i * 8, 67, 4.8, 2.6, 1.7, pick(['#e9e7e1', '#34373b', '#8d2f27', '#5c6f85']), '#4a4d50', 0, 3);
  const tree = (x, y, s) => { const c = hex(pick(['#56703a', '#48612f', '#6a7f45', '#7c8a4a'])), t = []; for (let i = 0; i < 60 * s; i++) { const a = R(0, 6.283), u = R(-0.6, 1), q = Math.sqrt(1 - u * u) * 3.3 * s; t.push([x + Math.cos(a) * q, y + Math.sin(a) * q, 4 * s + u * 3.6 * s, 0.62 + 0.3 * (u + 0.6)]); } objs.push({ x, y, z: 0, tree: t, c, s }); };
  for (let i = 0; i < 12; i++) tree(-22 + R(-1, 1), -88 + i * 15, R(0.8, 1.3)); for (let i = 0; i < 15; i++) tree(-118 + i * 16.5, 10.5 + R(-1, 1), R(0.7, 1.1)); for (let i = 0; i < 30; i++) { const x = R(-118, 118), y = pick([R(-88, -80), R(80, 88)]); if (inside(x, y)) tree(x, y, R(0.9, 1.6)); } for (let i = 0; i < 14; i++) tree(R(52, 112), pick([R(22, 30), R(68, 78)]), R(0.8, 1.4));
  const ground = []; while (ground.length < 9500) { const x = R(-135, 135), y = R(-98, 98); if (inside(x, y)) ground.push([x, y, hex(groundAt(x, y)), R(0.72, 1.2)]); }
  const groundCss = ground.map((g) => css(g[2], g[3]));
  for (const o of objs) { if (o.tree) o.tc = o.tree.map((p) => css(o.c, p[3] + 0.25)); else for (const f of o.f) { f.l = 0.62 + 0.38 * Math.max(0, f.n[0] * -0.35 + f.n[1] * -0.5 + f.n[2] * 0.85); f.fill = css(f.c, f.l); f.dark = css(f.c, 0.1); f.dc = f.dots.map((p) => css(f.c, f.l * p[3])); } }
  window.KGSite = function (cv, opt) {
    const g = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)'); let raf = 0, yaw = 0.62, pitch = 0.52, last = 0, dead = false, seen = true, drag = null;
    const io = window.IntersectionObserver ? new IntersectionObserver((e) => { seen = e[0].isIntersecting; }) : null; io && io.observe(cv);
    const dn = (e) => { drag = [e.clientX, yaw]; }, mv = (e) => { if (drag) { yaw = drag[1] + (e.clientX - drag[0]) * 0.006; } }, up = () => { drag = null; };
    cv.addEventListener('pointerdown', dn); window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
    function draw(t) {
      if (dead) return; raf = requestAnimationFrame(draw); if (!seen && last) return; const dt = Math.min(60, t - (last || t)); if (last && dt < 24) return; last = t;
      const o = opt(), W = cv.clientWidth, H = cv.clientHeight, r = Math.min(1.5, devicePixelRatio || 1); if (!W) return;
      if (cv.width !== Math.round(W * r) || cv.height !== Math.round(H * r)) { cv.width = Math.round(W * r); cv.height = Math.round(H * r); }
      const map = o.mode === 'map', want = map ? 1.5708 : (o.pitch || 0.52); pitch += (want - pitch) * (still.matches ? 1 : 0.09); if (!still.matches && !drag && !map && !o.hold) yaw += dt * 0.00011;
      g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H);
      const s = Math.min(W / 300, H / 190) * (o.zoom || 1), cx = W * (o.cx || 0.5), cy = H * (o.cy || 0.52), yw = yaw + (o.turn || 0), ca = Math.cos(yw), sa = Math.sin(yw), sp = Math.sin(pitch), cp = Math.cos(pitch), D = 520;
      const P = (x, y, z) => { const a = x * ca - y * sa, b = x * sa + y * ca, d = b * cp - z * sp, k = D / (D + d) * s; return [cx + a * k, cy - (b * sp + z * cp) * k, d]; };
      const poly = (pts) => { g.beginPath(); pts.forEach((p, i) => { const q = P(p[0], p[1], p[2] || 0); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); };
      const pts = o.mode === 'points', mesh = o.mode === 'mesh', ds = Math.max(1, s * (pts ? 0.42 : 0.62));
      poly(edge); g.fillStyle = mesh ? '#1b1a17' : pts ? '#141310' : '#5f6a43'; g.fill();
      if (mesh) { g.strokeStyle = 'rgba(205,182,140,0.28)'; g.lineWidth = 0.7; g.save(); poly(edge); g.clip(); g.beginPath(); for (let i = -140; i <= 140; i += 10) { let a = P(i, -100, 0), b = P(i, 100, 0); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); if (i >= -100 && i <= 100) { a = P(-140, i, 0); b = P(140, i, 0); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); } } g.stroke(); g.restore(); }
      else { if (!pts) { g.save(); poly(edge); g.clip(); for (const p of patches) { poly([[p[0], p[1]], [p[0] + p[2], p[1]], [p[0] + p[2], p[1] + p[3]], [p[0], p[1] + p[3]]]); g.fillStyle = p[4]; g.fill(); } g.restore(); } for (let i = 0; i < ground.length; i++) { const q = P(ground[i][0], ground[i][1], 0); g.fillStyle = groundCss[i]; g.fillRect(q[0], q[1], ds, ds * 0.8); } }
      const ord = objs.map((b) => [P(b.x, b.y, b.z)[2] - b.z * 0.02, b]).sort((a, b) => b[0] - a[0]);
      for (const [, b] of ord) {
        if (b.tree) { if (mesh) { const q = P(b.x, b.y, 4 * b.s); g.strokeStyle = 'rgba(156,195,201,0.5)'; g.beginPath(); g.arc(q[0], q[1], 3.2 * b.s * s, 0, 7); g.stroke(); } else for (let i = 0; i < b.tree.length; i++) { const p = b.tree[i], q = P(p[0], p[1], p[2]); g.fillStyle = b.tc[i]; g.fillRect(q[0], q[1], ds * 1.25, ds * 1.25); } continue; }
        for (const f of b.f) { const n = f.n, vy = n[0] * sa + n[1] * ca; if (vy * cp - n[2] * sp >= 0) continue; poly(f.pts); g.fillStyle = mesh ? '#211f1b' : pts ? f.dark : f.fill; g.fill();
          if (mesh) { g.strokeStyle = 'rgba(228,210,173,0.85)'; g.lineWidth = 0.9; g.stroke(); } else for (let i = 0; i < f.dots.length; i++) { const p = f.dots[i], q = P(p[0], p[1], p[2]); g.fillStyle = f.dc[i]; g.fillRect(q[0], q[1], ds, ds); } }
      }
    }
    raf = requestAnimationFrame(draw);
    return () => { dead = true; cancelAnimationFrame(raf); io && io.disconnect(); window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); };
  };
})();
