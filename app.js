const preview = document.querySelector('#preview');
const motion = document.querySelector('#motion');
const dialog = document.querySelector('dialog');
const player = dialog.querySelector('video');
let resume = false;

function startPreview() {
  if (!preview.src) preview.src = 'media/preview.mp4';
  preview.muted = true;
  preview.play().catch(() => {});
}
function updateMotion() {
  motion.setAttribute('aria-label', preview.paused ? 'Play preview' : 'Pause preview');
  motion.querySelector('path').setAttribute('d', preview.paused ? 'M3 1 15 8 3 15Z' : 'M3 2h4v12H3zm6 0h4v12H9z');
}
motion.hidden = false;
motion.onclick = () => preview.paused ? startPreview() : preview.pause();
preview.onplay = preview.onpause = updateMotion;
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData) startPreview();

document.querySelectorAll('[data-time]').forEach(link => {
  link.onclick = event => {
    if (!dialog.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    resume = !preview.paused;
    preview.pause();
    dialog.showModal();
    player.currentTime = Number(link.dataset.time);
    player.play().catch(() => {});
  };
});
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
dialog.onclose = () => {
  player.pause();
  if (resume) startPreview();
};
