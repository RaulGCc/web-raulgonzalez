/**
 * Retrato de partículas: lee /img/retrato.png (luminancia + máscara en alfa)
 * y coloca un píxel azul por punto; los píxeles huyen del cursor.
 */
interface P { x: number; y: number; tx: number; ty: number; vx: number; vy: number; c: string; s: number }

export function initParticles(cv: HTMLCanvasElement, reduced: boolean): void {
  const cx = cv.getContext('2d');
  if (!cx) return;
  let P: P[] = [];
  let W = 0, H = 0, mx = -999, my = -999, raf = 0, visible = true;
  let data: ImageData | null = null;

  const img = new Image();
  img.onload = () => {
    const o = document.createElement('canvas');
    o.width = img.width; o.height = img.height;
    const g = o.getContext('2d');
    if (!g) return;
    g.drawImage(img, 0, 0);
    data = g.getImageData(0, 0, o.width, o.height);
    size();
    if (reduced) draw();
  };
  img.src = '/img/retrato.png';

  function targets(): [number, number, string, number][] {
    if (!data) return [];
    const { width: iw, height: ih, data: d } = data;
    const sc = Math.min(W / iw, H / ih), ox = (W - iw * sc) / 2, oy = H - ih * sc;
    const st = W < 500 ? 1.9 : 1.5;
    const out: [number, number, string, number][] = [];
    for (let y = 0; y < ih; y += st) for (let x = 0; x < iw; x += st) {
      const i = (Math.floor(y) * iw + Math.floor(x)) * 4;
      if (d[i + 3] < 128) continue;
      const t = d[i] / 255;
      out.push([ox + x * sc, oy + y * sc, `rgba(${Math.round(30 + t * 200)},${Math.round(80 + t * 170)},255,${(0.28 + t * 0.72).toFixed(2)})`, Math.max(1.6, sc * st * 0.62)]);
    }
    return out;
  }

  function size() {
    const r = cv.getBoundingClientRect(), dp = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height;
    cv.width = W * dp; cv.height = H * dp;
    cx!.setTransform(dp, 0, 0, dp, 0, 0);
    P = targets().map(([tx, ty, c, s], i) => {
      const old = P[i];
      return { x: old ? old.x : Math.random() * W, y: old ? old.y : Math.random() * H, tx, ty, vx: 0, vy: 0, c, s };
    });
    if (reduced) P.forEach((p) => { p.x = p.tx; p.y = p.ty; });
  }

  function draw(t = 0) {
    cx!.clearRect(0, 0, W, H);
    for (const p of P) {
      const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
      if (d2 < 6400) { const f = ((6400 - d2) / 6400) * 3.2, d = Math.sqrt(d2) || 1; p.vx += (dx / d) * f; p.vy += (dy / d) * f; }
      p.vx += (p.tx - p.x) * 0.045; p.vy += (p.ty - p.y) * 0.045;
      p.vx *= 0.82; p.vy *= 0.82; p.x += p.vx; p.y += p.vy;
      cx!.fillStyle = p.c; cx!.fillRect(p.x, p.y, p.s, p.s);
    }
    if (!reduced) {
      const sy = ((t / 14) % (H + 60)) - 30;
      cx!.fillStyle = 'rgba(90,169,255,.08)'; cx!.fillRect(0, sy, W, 2);
    }
  }

  function loop(t: number) { draw(t); raf = visible ? requestAnimationFrame(loop) : 0; }

  cv.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; if (reduced) draw(); });
  cv.addEventListener('pointerleave', () => { mx = my = -999; if (reduced) draw(); });
  new ResizeObserver(() => { size(); if (reduced) draw(); }).observe(cv);
  // Pausa la animación cuando el retrato no se ve (ahorra batería)
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !reduced && !raf) raf = requestAnimationFrame(loop);
  }).observe(cv);
  if (!reduced) raf = requestAnimationFrame(loop);
}
