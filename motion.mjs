// Reference-led choreography using native scrolling and browser animations.
// All content stays readable when this enhancement is unavailable.
export function initMotion() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 1025px)');
  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  const hero = document.querySelector('#home');
  const stage = document.querySelector('#avatarStage');
  const portrait = document.querySelector('.portrait img');
  const timeline = document.querySelector('.career-timeline');
  const ease = getComputedStyle(root).getPropertyValue('--ease-out').trim();
  const abort = new AbortController();
  const listen = (node, type, fn, options = {}) => node.addEventListener(type, fn, { ...options, signal: abort.signal });
  const clamp = n => Math.max(0, Math.min(1, n));
  const animations = new Set();
  let avatar, bounds, frame = 0, lastY = scrollY, directionStart = scrollY;
  const heroCopy = [...hero.querySelectorAll('.hero-greeting, .hero-role, .hero-bottom')];
  const progress = document.createElement('div');
  progress.className = 'reading-progress'; progress.setAttribute('aria-hidden', 'true'); header.append(progress);
  const careerProgress = document.createElement('span');
  careerProgress.className = 'career-progress'; careerProgress.setAttribute('aria-hidden', 'true'); timeline.prepend(careerProgress);

  function play(element, keyframes, duration = 700, delay = 0) {
    if (reduce.matches || !element.animate) return;
    const animation = element.animate(keyframes, { duration, delay, easing: ease, fill: 'backwards' });
    animations.add(animation);
    animation.finished.catch(() => {}).finally(() => animations.delete(animation));
  }

  // Mask individual words without changing their accessible heading name.
  const wordGroups = new Map();
  document.querySelectorAll('h1, h2, .showcase-copy > h3').forEach(heading => {
    heading.setAttribute('aria-label', heading.innerText.replace(/\s+/g, ' ').trim());
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    const words = [];
    nodes.forEach(node => {
      const fragment = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(text => {
        if (!text.trim()) { fragment.append(document.createTextNode(text)); return; }
        const mask = document.createElement('span'); mask.className = 'word-mask'; mask.setAttribute('aria-hidden', 'true');
        const word = document.createElement('span'); word.className = 'motion-word'; word.textContent = text;
        mask.append(word); fragment.append(mask); words.push(word);
      });
      node.replaceWith(fragment);
    });
    wordGroups.set(heading, words);
  });
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      reveal.unobserve(element);
      const words = wordGroups.get(element);
      if (words) words.forEach((word, i) => play(word, [
        { transform: 'translate3d(0, 105%, 0)', opacity: 0 }, { transform: 'translate3d(0, 0, 0)', opacity: 1 }
      ], 800, i * 50));
      else {
        const side = element.matches('.contact-information') ? '-24px' : element.matches('.contact-invitation') ? '24px' : '0px';
        play(element, [
          { opacity: .12, transform: `translate3d(${side}, ${side === '0px' ? '32px' : '0px'}, 0)` },
          { opacity: 1, transform: 'translate3d(0, 0, 0)' }
        ], 700, Number(element.dataset.motionDelay || 0));
      }
    });
  }, { rootMargin: '0px 0px -4% 0px', threshold: .08 });
  wordGroups.forEach((_, heading) => reveal.observe(heading));
  document.querySelectorAll('.about-copy > p, .education, .career-role, .career-date, .career-description, .work-card, .showcase-copy > p, .hero-world, .research-story, .publications > article, .skills-list > div, .apps-section, .contact-information, .contact-invitation, .footer-signature').forEach(element => reveal.observe(element));
  document.querySelectorAll('.work-card, .skills-list > div').forEach((element, i) => { element.dataset.motionDelay = (i % 3) * 70; });
  heroCopy.forEach((element, i) => play(element, [{ opacity: .1, transform: 'translate3d(0, 24px, 0)' }, { opacity: 1, transform: 'translate3d(0, 0, 0)' }], 800, i * 70));

  // Two copies form a rolling label; the duplicate never reaches assistive tech.
  document.querySelectorAll('.nav-content > a').forEach(link => {
    const label = document.createElement('span'); label.className = 'nav-label';
    const first = document.createElement('span'); first.textContent = link.textContent;
    const copy = first.cloneNode(true); copy.className = 'nav-label-copy'; copy.setAttribute('aria-hidden', 'true');
    label.append(first, copy); link.replaceChildren(label);
    play(link, [{ opacity: .1, transform: 'translate3d(0,-12px,0)' }, { opacity: 1, transform: 'translate3d(0,0,0)' }], 700, [...link.parentElement.children].indexOf(link) * 50);
  });

  function measure() {
    const y = scrollY;
    const h = hero.getBoundingClientRect(), p = portrait.getBoundingClientRect(), t = timeline.getBoundingClientRect();
    const width = stage.offsetWidth, height = stage.offsetHeight;
    const scale = Math.min(.84, p.width / (width * .8), p.height / (height * .85));
    bounds = {
      heroTop: h.top + y, heroHeight: h.height,
      dockEnd: Math.max(1, p.top + y - header.offsetHeight - 80),
      dx: p.left + p.width / 2 - (h.left + h.width / 2),
      dy: p.bottom + y - (h.top + y) - height * scale,
      scale, timelineTop: t.top + y, timelineHeight: t.height,
      scrollHeight: Math.max(1, document.documentElement.scrollHeight - innerHeight)
    };
    schedule();
  }

  function update() {
    frame = 0;
    if (!bounds || document.hidden) return;
    const y = Math.max(0, scrollY);
    progress.style.transform = `scaleX(${clamp(y / bounds.scrollHeight)})`;
    const delta = y - lastY;
    if ((delta > 0 && lastY < directionStart) || (delta < 0 && lastY > directionStart)) directionStart = lastY;
    if (y < 100 || delta < -2 || header.matches(':focus-within') || document.querySelector('.nav-shell').classList.contains('is-open')) header.classList.remove('is-scrolling-down');
    else if (delta > 2 && y - directionStart > 80) header.classList.add('is-scrolling-down');
    lastY = y;
    const flight = desktop.matches && !reduce.matches && avatar && stage.dataset.ready === 'true' && !document.querySelector('#avatarCanvas').hidden;
    root.classList.toggle('has-avatar-flight', Boolean(flight));
    if (flight) {
      const p = clamp(y / bounds.dockEnd);
      // Linear scroll mapping keeps the character attached to the gesture.
      stage.style.transform = `translateX(-50%) translate3d(${bounds.dx * (1 - (1 - p) ** 2)}px, ${bounds.dy * p}px, 0) scale(${1 + (bounds.scale - 1) * p})`;
      avatar.setScrollProgress(p);
      const exit = clamp(y / (bounds.heroHeight * .65));
      heroCopy.forEach(element => { element.style.opacity = 1 - exit; element.style.translate = `0 ${exit * 64}px`; element.style.visibility = exit === 1 ? 'hidden' : ''; });
    } else {
      stage.style.removeProperty('transform'); avatar?.setScrollProgress(0);
      heroCopy.forEach(element => { element.style.removeProperty('opacity'); element.style.removeProperty('translate'); element.style.removeProperty('visibility'); });
    }
    careerProgress.style.transform = `scaleY(${reduce.matches ? 1 : clamp((y + innerHeight * .72 - bounds.timelineTop) / bounds.timelineHeight)})`;
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  listen(window, 'scroll', schedule, { passive: true });
  listen(window, 'resize', measure, { passive: true });
  listen(document, 'visibilitychange', schedule);
  listen(document.querySelector('#avatarCanvas'), 'webglcontextlost', schedule);
  listen(reduce, 'change', () => { animations.forEach(animation => animation.cancel()); measure(); });
  listen(desktop, 'change', measure);
  listen(document, 'focusin', () => header.classList.remove('is-scrolling-down'));
  listen(window, 'pagehide', event => {
    if (event.persisted) return;
    abort.abort(); reveal.disconnect(); resize.disconnect(); cancelAnimationFrame(frame); animations.forEach(animation => animation.cancel());
  });
  const resize = new ResizeObserver(measure); resize.observe(document.querySelector('main'));
  document.fonts?.ready.then(measure);
  measure();
  return { connectAvatar(controller) { avatar = controller; measure(); } };
}
