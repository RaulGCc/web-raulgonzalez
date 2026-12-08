/**
 * Lente pixelada: al pasar el ratón por la foto, un círculo alrededor del
 * cursor deja ver el personaje pixelado. En móvil se activa al tocar y
 * arrastrar, y se cierra sola al soltar.
 * Solo se mueve cuando la persona interactúa, así que funciona también con
 * «reducir movimiento».
 */
export function initLens(pic: HTMLElement): void {
  let hideTimer = 0;

  const move = (e: PointerEvent) => {
    const r = pic.getBoundingClientRect();
    pic.style.setProperty('--x', `${e.clientX - r.left}px`);
    pic.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  const show = (e: PointerEvent) => { clearTimeout(hideTimer); move(e); pic.classList.add('on'); };
  const hide = () => pic.classList.remove('on');

  pic.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') show(e); });
  pic.addEventListener('pointermove', (e) => { if (pic.classList.contains('on')) move(e); });
  pic.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hide(); });
  pic.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') show(e); });
  pic.addEventListener('pointerup', (e) => {
    if (e.pointerType !== 'mouse') hideTimer = window.setTimeout(hide, 900);
  });
}
