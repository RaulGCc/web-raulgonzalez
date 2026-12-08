/**
 * Carrusel 3D de estudios: la carta activa va delante y las demás se abren
 * a los lados en profundidad. Pulsar la carta activa la voltea.
 * Se maneja con flechas, puntos, teclado (← →) y arrastrando.
 */
export function initCarousel(root: HTMLElement): void {
  const cards = Array.from(root.querySelectorAll<HTMLElement>('.ec'));
  const dots = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-dot]'));
  const live = root.querySelector<HTMLElement>('[data-live]');
  const stage = root.querySelector<HTMLElement>('.stage');
  const n = cards.length;
  if (!n || !stage) return;
  let active = 0;
  let announce = false;

  const offset = (i: number) => {
    let d = (i - active) % n;
    if (d < -Math.floor(n / 2)) d += n;
    if (d > Math.ceil(n / 2) - 1) d -= n;
    return d;
  };

  function setFlip(card: HTMLElement, on: boolean) {
    card.classList.toggle('flipped', on);
    const [front, back] = card.querySelectorAll<HTMLElement>('.face');
    front.inert = on;
    back.inert = !on || !card.classList.contains('active');
    card.querySelector('.front [data-flip]')?.setAttribute('aria-expanded', String(on));
  }

  function layout() {
    const w = cards[0].offsetWidth;
    const spread = innerWidth < 600 ? 0.5 : 0.74;
    cards.forEach((c, i) => {
      const d = offset(i), a = Math.abs(d);
      c.style.transform = `translateX(${d * w * spread}px) translateZ(${-a * 180}px) rotateY(${-d * 32}deg) scale(${1 - a * 0.06})`;
      c.style.zIndex = String(10 - a);
      c.style.opacity = a >= 2 ? '0.3' : String(1 - a * 0.1);
      c.style.filter = a ? `brightness(${1 - a * 0.28}) saturate(.7)` : '';
      const isActive = d === 0;
      c.classList.toggle('active', isActive);
      if (!isActive) setFlip(c, false);
      // Solo la carta activa es navegable con teclado
      c.querySelectorAll<HTMLElement>('button').forEach((b) => (b.tabIndex = isActive ? 0 : -1));
      c.setAttribute('aria-hidden', String(!isActive));
      const back = c.querySelector<HTMLElement>('.back');
      if (back) back.inert = !isActive || !c.classList.contains('flipped');
    });
    dots.forEach((b, i) => b.setAttribute('aria-current', String(i === active)));
    if (live && announce) live.textContent = cards[active].getAttribute('aria-label') ?? '';
  }

  const go = (i: number) => { active = (i + n) % n; announce = true; layout(); };

  root.querySelector('[data-prev]')?.addEventListener('click', () => go(active - 1));
  root.querySelector('[data-next]')?.addEventListener('click', () => go(active + 1));
  dots.forEach((b, i) => b.addEventListener('click', () => go(i)));

  // Arrastrar para cambiar de carta
  let startX = 0, dragging = false, moved = false;
  stage.addEventListener('pointerdown', (e) => { dragging = true; moved = false; startX = e.clientX; });
  addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 45) { moved = true; go(active + (dx < 0 ? 1 : -1)); }
  });

  cards.forEach((c, i) => c.addEventListener('click', (e) => {
    if (moved) { moved = false; return; }
    const btn = (e.target as Element).closest('[data-flip]');
    if (i !== active) { go(i); return; }
    const on = !c.classList.contains('flipped');
    setFlip(c, on);
    // Lleva el foco al botón de la cara que queda visible
    if (btn) c.querySelector<HTMLElement>(on ? '.back [data-flip]' : '.front [data-flip]')?.focus();
  }));

  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1); }
  });

  new ResizeObserver(layout).observe(stage);
  layout();
}
