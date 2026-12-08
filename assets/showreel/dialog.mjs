const trigger = document.querySelector('#watchShowreel');
const dialog = document.querySelector('#showreelDialog');
const video = document.querySelector('#showreelVideo');
const closeButton = document.querySelector('#closeShowreel');
if (trigger && dialog && video && closeButton && typeof dialog.showModal === 'function') {
  let returnTo = trigger;
  let previousOverflow;
  trigger.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (dialog.open) return;
    returnTo = document.activeElement;
    previousOverflow = document.documentElement.style.overflow;
    video.muted = true;
    video.poster = 'assets/showreel/manas-kumar-poster.png';
    video.src = trigger.href;
    video.load();
    dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
    closeButton.focus({ preventScroll: true });
  });
  closeButton.addEventListener('click', () => dialog.close());
  // Keep Tab within the modal, including browsers that allow toolbar focus
  // after the final native media control. Escape uses native cancel handling.
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const last = dialog.querySelector('a[href]');
    if (event.shiftKey && document.activeElement === closeButton) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      closeButton.focus();
    }
  });
  dialog.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
    document.documentElement.style.overflow = previousOverflow ?? '';
    if (returnTo instanceof HTMLElement && returnTo.isConnected) returnTo.focus({ preventScroll: true });
  });
  window.addEventListener('pagehide', () => video.pause());
}
