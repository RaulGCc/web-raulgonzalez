/**
 * Foto que se deshace en píxeles: al pasar el ratón (o tocar en móvil) la foto
 * se rompe en bloques con sus colores reales, que huyen del cursor; al salir
 * vuelven a su sitio y la foto reaparece.
 */
interface P { x: number; y: number; tx: number; ty: number; vx: number; vy: number; c: string }

export function initParticles(pic: HTMLElement): void {
  // Solo se mueve cuando la persona pasa el ratón o toca: por eso funciona también con «reducir movimiento»
  const img = pic.querySelector<HTMLImageElement>('#photo');
  const cv = pic.querySelector<HTMLCanvasElement>('#cv');
  const cx = cv?.getContext('2d');
  if (!img || !cv || !cx) return;

  let P: P[] = [];
  let W = 0, H = 0, size = 4, mx = -999, my = -999, raf = 0;
  let broken = false, touchTimer = 0;

  function build() {
    if (!img!.complete || !img!.naturalWidth) return;
    const r = pic.getBoundingClientRect(), dp = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height;
    cv!.width = W * dp; cv!.height = H * dp;
    cx!.setTransform(dp, 0, 0, dp, 0, 0);
    // misma colocación que object-fit: contain + abajo centrado
    const iw = img!.naturalWidth, ih = img!.naturalHeight;
    const sc = Math.min(W / iw, H / ih), dw = iw * sc, dh = ih * sc, ox = (W - dw) / 2, oy = H - dh;
    size = Math.max(4, Math.round(Math.min(dw, dh) / (W < 500 ? 55 : 80)));
    const cols = Math.ceil(dw / size), rows = Math.ceil(dh / size);
    const o = document.createElement('canvas');
    o.width = cols; o.height = rows;
    const g = o.getContext('2d', { willReadFrequently: true });
    if (!g) return;
    g.drawImage(img!, 0, 0, cols, rows);
    const d = g.getImageData(0, 0, cols, rows).data;
    P = [];
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 4;
      if (d[i + 3] < 120) continue;
      const tx = ox + x * size, ty = oy + y * size;
      P.push({ x: tx, y: ty, tx, ty, vx: 0, vy: 0, c: `rgb(${d[i]},${d[i + 1]},${d[i + 2]})` });
    }
  }

  function burst() {
    for (const p of P) {
      const dx = p.x - mx, dy = p.y - my, dist = Math.hypot(dx, dy) || 1;
      const f = Math.max(0, 1 - dist / (W * 0.6)) * 14 + Math.random() * 3;
      p.vx += (dx / dist) * f + (Math.random() - 0.5) * 4;
      p.vy += (dy / dist) * f + (Math.random() - 0.5) * 4;
    }
  }

  function frame() {
    cx!.clearRect(0, 0, W, H);
    let moving = 0;
    for (const p of P) {
      if (broken) {
        const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy, R = W * 0.22;
        if (d2 < R * R) { const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 2.4; p.vx += (dx / d) * f; p.vy += (dy / d) * f; }
        p.vx += (p.tx - p.x) * 0.012; p.vy += (p.ty - p.y) * 0.012;
        p.vx *= 0.9; p.vy *= 0.9;
      } else {
        p.vx += (p.tx - p.x) * 0.08; p.vy += (p.ty - p.y) * 0.08;
        p.vx *= 0.78; p.vy *= 0.78;
      }
      p.x += p.vx; p.y += p.vy;
      moving += Math.abs(p.x - p.tx) + Math.abs(p.y - p.ty);
      cx!.fillStyle = p.c;
      cx!.fillRect(p.x, p.y, size - 1, size - 1);
    }
    // Recompuesta: vuelve la foto y se para la animación
    if (!broken && moving / Math.max(1, P.length) < 0.4) {
      img!.style.opacity = '1';
      cx!.clearRect(0, 0, W, H);
      raf = 0;
      return;
    }
    raf = requestAnimationFrame(frame);
  }

  const start = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const setPointer = (e: PointerEvent) => { const r = pic.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };

  function breakApart(e: PointerEvent) {
    if (!P.length) build();
    setPointer(e);
    if (!broken) {
      broken = true;
      P.forEach((p) => { if (!raf) { p.x = p.tx; p.y = p.ty; } });
      img!.style.opacity = '0';
      burst();
    }
    start();
  }
  function rebuild() { broken = false; mx = my = -999; start(); }

  pic.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') breakApart(e); });
  pic.addEventListener('pointermove', (e) => { if (broken) setPointer(e); });
  pic.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') rebuild(); });
  // En pantallas táctiles: tocar rompe la foto y se recompone sola
  pic.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return;
    breakApart(e);
    clearTimeout(touchTimer);
    touchTimer = window.setTimeout(rebuild, 1400);
  });

  if (img.complete) build(); else img.addEventListener('load', build, { once: true });
  new ResizeObserver(() => { if (!broken) build(); }).observe(pic);
}
