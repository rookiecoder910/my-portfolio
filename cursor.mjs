import { spring, stepSpring } from './spring.mjs';

export function initButterflyCursor() {
  const pointer = matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const contrast = matchMedia('(forced-colors: active)');
  const abort = new AbortController();
  const listen = (node, name, fn) => node.addEventListener(name, fn, { signal: abort.signal });
  const cursor = document.createElement('div');
  cursor.className = 'butterfly-cursor'; cursor.setAttribute('aria-hidden', 'true');
  // Separate, mirrored wing geometry gives each side its own hinge.
  cursor.innerHTML = '<span class="butterfly-hotspot"></span><span class="butterfly-flight"><span class="butterfly-wing butterfly-wing-left"></span><span class="butterfly-wing butterfly-wing-right"></span><span class="butterfly-body"></span></span>';
  document.body.append(cursor);
  const flight = cursor.querySelector('.butterfly-flight');
  const x = spring(0), y = spring(0);
  let targetX = 0, targetY = 0, frame = 0, last = 0, visible = false;
  const enabled = () => pointer.matches && !reduced.matches && !contrast.matches;
  function hide() {
    visible = false; cancelAnimationFrame(frame); frame = 0;
    cursor.classList.remove('is-visible', 'is-flying', 'is-interactive', 'is-pressed');
    document.documentElement.classList.remove('has-butterfly-cursor');
  }
  function render(time) {
    const dt = Math.min((time - last) / 1000, .04); last = time;
    stepSpring(x, targetX, dt, 22); stepSpring(y, targetY, dt, 22);
    const tilt = Math.max(-18, Math.min(18, x.velocity * .025));
    flight.style.transform = `translate3d(${x.value - targetX + 12}px,${y.value - targetY - 13}px,0) rotate(${tilt}deg)`;
    const moving = Math.abs(x.value - targetX) + Math.abs(y.value - targetY) > .1 || Math.abs(x.velocity) + Math.abs(y.velocity) > 1;
    cursor.classList.toggle('is-flying', moving);
    frame = moving && visible ? requestAnimationFrame(render) : 0;
  }
  listen(document, 'pointermove', event => {
    if (event.pointerType !== 'mouse' || !enabled()) { hide(); return; }
    // Preserve text editing cursors; 3D canvases retain the butterfly during drag.
    if (event.target.closest('input, textarea, select, [contenteditable="true"]')) { hide(); return; }
    targetX = event.clientX; targetY = event.clientY;
    if (!visible) { x.value = targetX; y.value = targetY; x.velocity = y.velocity = 0; }
    visible = true;
    cursor.style.transform = `translate3d(${targetX}px,${targetY}px,0)`;
    cursor.classList.add('is-visible');
    cursor.classList.toggle('is-interactive', Boolean(event.target.closest('a, button, summary, [role="button"], canvas')));
    document.documentElement.classList.add('has-butterfly-cursor');
    if (!frame) { last = performance.now(); frame = requestAnimationFrame(render); }
  });
  listen(document, 'pointerdown', () => cursor.classList.add('is-pressed'));
  listen(document, 'pointerup', () => cursor.classList.remove('is-pressed'));
  listen(document, 'pointercancel', hide);
  listen(document.documentElement, 'pointerleave', hide);
  listen(window, 'blur', hide);
  listen(document, 'keydown', hide);
  listen(document, 'visibilitychange', () => { if (document.hidden) hide(); });
  [pointer, reduced, contrast].forEach(query => listen(query, 'change', hide));
  listen(window, 'pagehide', event => { if (!event.persisted) { hide(); abort.abort(); cursor.remove(); } });
}
