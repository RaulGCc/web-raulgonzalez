import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initLens } from './lens';
import { initCarousel } from './carousel';

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));
// ?motion en la URL fuerza las animaciones aunque el sistema pida reducir movimiento (para probar)
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches && !new URLSearchParams(location.search).has('motion');
if (!reduced) document.documentElement.classList.add('motion');

/* ---------- Aviso flotante ---------- */
let toastTimer = 0;
function toast(msg: string) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => t.classList.remove('on'), 2600);
}

/* ---------- Carga: el logo se abre en hexágono y la pantalla se parte ---------- */
function intro() {
  const ld = $('#ld');
  const nameLines = $$('.name i');
  if (reduced || !ld) { ld?.remove(); return; }
  gsap.set(nameLines, { yPercent: 105 });
  const tl = gsap.timeline({ onComplete: () => ld.remove() });
  tl.to('#ld img', { clipPath: 'polygon(50% -10%,110% 22%,110% 78%,50% 110%,-10% 78%,-10% 22%)', duration: 1.1, ease: 'power3.out', delay: 0.15 })
    .to('#ld img', { filter: 'drop-shadow(0 0 22px #22b8ff) brightness(1.15)', scale: 1.04, duration: 0.5 })
    .to('#ld img', { opacity: 0, scale: 1.3, duration: 0.4, ease: 'power2.in' }, '+=0.15')
    .to('#ld .t', { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '<0.1')
    .to('#ld .b', { yPercent: 100, duration: 0.9, ease: 'expo.inOut' }, '<')
    .to(nameLines, { yPercent: 0, duration: 1, stagger: 0.12, ease: 'power4.out' }, '-=0.55');
  ld.addEventListener('click', () => tl.progress(1));
  // Salida de seguridad: en equipos muy lentos, no dejar la pantalla de carga más de 5 s
  setTimeout(() => tl.progress(1), 5000);
}

/* ---------- Animaciones de scroll ---------- */
function scrollAnimations() {
  if (reduced) {
    $$('.ti').forEach((li) => li.classList.add('on'));
    gsap.set('#tlf', { scaleY: 1 });
    return;
  }
  // Revelado: IntersectionObserver funciona aunque se salte de golpe a una sección
  const io = new IntersectionObserver((entries) => {
    const shown = entries.filter((e) => e.isIntersecting).map((e) => e.target);
    if (!shown.length) return;
    shown.forEach((el) => io.unobserve(el));
    gsap.to(shown, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out' });
  }, { rootMargin: '0px 0px -10% 0px' });
  $$('.rv').forEach((el) => io.observe(el));

  // Línea temporal: se rellena con el scroll y enciende cada punto
  const tl = $('#tl');
  if (tl) {
    gsap.to('#tlf', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: tl, start: 'top 60%', end: 'bottom 60%', scrub: 0.4 } });
    $$('.ti').forEach((li) => ScrollTrigger.create({ trigger: li, start: 'top 60%', toggleClass: 'on' }));
  }
}

/* ---------- Contadores ---------- */
function counters() {
  $$('[data-count]').forEach((el) => {
    const to = Number(el.dataset.count), suffix = el.dataset.suffix ?? '';
    const fmt = (v: number) => (suffix ? `+${Math.round(v)}${suffix}` : String(Math.round(v)));
    if (reduced) { el.textContent = fmt(to); return; }
    const o = { v: 0 };
    el.textContent = fmt(0);
    gsap.to(o, { v: to, duration: 1.6, ease: 'power3.out', onUpdate: () => { el.textContent = fmt(o.v); }, scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
  });
}

/* ---------- Menú a pantalla completa ---------- */
function menu() {
  const m = $('#menu'), b = $<HTMLButtonElement>('#mbtn');
  if (!m || !b) return;
  const label = b.querySelector('span')!;
  let open = false;
  const set = (on: boolean) => {
    open = on;
    b.setAttribute('aria-expanded', String(on));
    label.textContent = on ? b.dataset.close! : b.dataset.open!;
    document.body.style.overflow = on ? 'hidden' : '';
    if (on) {
      m.hidden = false;
      gsap.fromTo(m, { clipPath: 'circle(0% at calc(100% - 60px) 36px)' }, { clipPath: 'circle(150% at calc(100% - 60px) 36px)', duration: reduced ? 0 : 0.7, ease: 'power3.inOut' });
      gsap.fromTo('#menu nav a', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: reduced ? 0 : 0.5, delay: reduced ? 0 : 0.25 });
      setTimeout(() => m.querySelector<HTMLElement>('nav a')?.focus(), reduced ? 0 : 300);
    } else {
      gsap.to(m, { clipPath: 'circle(0% at calc(100% - 60px) 36px)', duration: reduced ? 0 : 0.5, ease: 'power3.inOut', onComplete: () => { m.hidden = true; } });
    }
  };
  b.addEventListener('click', () => set(!open));
  m.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) set(false); });
  const pv = (a: HTMLElement | null) => {
    if (!a) return;
    $('#pvm')!.textContent = a.dataset.pv ?? '';
    $('#pvt')!.textContent = a.dataset.label ?? '';
  };
  m.addEventListener('mouseover', (e) => pv((e.target as Element).closest<HTMLElement>('[data-pv]')));
  m.addEventListener('focusin', (e) => pv((e.target as Element).closest<HTMLElement>('[data-pv]')));
  document.addEventListener('keydown', (e) => {
    if (!open) return;
    if (e.key === 'Escape') { set(false); b.focus(); }
    if (e.key === 'Tab') { // mantiene el foco dentro del menú y el botón
      const f = [b, ...m.querySelectorAll<HTMLElement>('nav a')];
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
}

/* ---------- Cinta de tecnologías ---------- */
function ticker() {
  const b = $<HTMLButtonElement>('#mqb'), box = $('#mqs');
  if (!b || !box) return;
  if (reduced) box.classList.add('paused');
  const sync = () => { b.textContent = box.classList.contains('paused') ? b.dataset.play! : b.dataset.pause!; };
  sync();
  b.addEventListener('click', () => { box.classList.toggle('paused'); sync(); });
}

/* ---------- Eslogan que se descifra letra a letra ---------- */
function slogan() {
  const el = $('#slogan');
  if (!el) return;
  const chars = Array.from(el.querySelectorAll<HTMLElement>('.ch'));
  const finals = chars.map((c) => c.textContent ?? '');
  if (reduced) return; // con «reducir movimiento» se ve la frase directamente
  const pool = '!<>-_\/[]{}=+*^?#01';
  const rnd = () => pool[Math.floor(Math.random() * pool.length)];
  // La letra real sigue ocupando su sitio (transparente) y el símbolo se dibuja encima
  const scramble = () => chars.forEach((c, i) => { if (finals[i].trim()) { c.dataset.s = rnd(); c.classList.add('scr'); } });
  scramble();
  // Empieza cuando el eslogan se ve en pantalla (IntersectionObserver no depende del cálculo de alturas)
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    let frame = 0;
    const timer = window.setInterval(() => {
      frame++;
      chars.forEach((c, i) => {
        if (!finals[i].trim()) return;
        if (frame > i * 2 + 8) c.classList.remove('scr');
        else c.dataset.s = rnd();
      });
      if (frame > chars.length * 2 + 10) clearInterval(timer);
    }, 45);
  }, { threshold: 0.35 });
  io.observe(el);
}

/* ---------- Copiar email ---------- */
function copyEmail() {
  const b = $<HTMLButtonElement>('#cpy');
  b?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.email!); toast(b.dataset.ok!); }
    catch { toast(`${b.dataset.ko!}: ${b.dataset.email!}`); }
  });
}

/* ---------- Easter egg: 5 clics en el logo ---------- */
function easterEgg() {
  const a = $<HTMLAnchorElement>('#logo'), img = a?.querySelector('img');
  if (!a || !img) return;
  let clicks = 0, timer = 0;
  a.addEventListener('click', (e) => {
    clicks++;
    clearTimeout(timer);
    timer = window.setTimeout(() => (clicks = 0), 1500);
    if (clicks < 5) return;
    e.preventDefault();
    clicks = 0;
    const r = img.getBoundingClientRect();
    img.style.opacity = '0';
    const px = Array.from({ length: 64 }, (_, i) => {
      const el = document.createElement('i');
      el.className = 'px';
      el.style.left = `${r.left + 4 + (i % 8) * 5.5}px`;
      el.style.top = `${r.top + 4 + Math.floor(i / 8) * 5.5}px`;
      document.body.appendChild(el);
      return el;
    });
    requestAnimationFrame(() => px.forEach((el) => {
      el.style.transform = `translate(${(Math.random() - 0.3) * innerWidth * 0.7}px,${Math.random() * innerHeight * 0.8}px) rotate(${Math.random() * 360}deg)`;
    }));
    toast($('main')?.dataset.egg ?? '');
    setTimeout(() => px.forEach((el) => { el.style.transform = 'none'; }), 1100);
    setTimeout(() => { px.forEach((el) => el.remove()); img.style.opacity = '1'; }, 2000);
  });
}

intro();
scrollAnimations();
counters();
menu();
ticker();
copyEmail();
slogan();
easterEgg();
const edu = $('#edu');
if (edu) initCarousel(edu);
const pic = $('#pic');
if (pic) initLens(pic);

// Recalcula las posiciones de scroll cuando ya han cargado fuentes e imágenes
addEventListener('load', () => ScrollTrigger.refresh());
document.fonts?.ready.then(() => ScrollTrigger.refresh());
