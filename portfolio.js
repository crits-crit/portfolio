const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const motion = document.querySelector('.motion');
const viewer = document.querySelector('.viewer');
const viewerStage = viewer.querySelector('.viewer-stage');
let playing = !reducedMotion.matches;

function updatePreviews() {
  for (const image of document.querySelectorAll('img[data-animated]')) {
    const still = image.dataset.still ?? image.getAttribute('src');
    image.dataset.still = still;
    const preview = playing ? image.dataset.animated : still;
    if (image.getAttribute('src') !== preview) image.src = preview;
  }
  motion.textContent = playing ? 'Pause animations' : 'Play animations';
}

motion.hidden = false;
updatePreviews();
motion.addEventListener('click', () => {
  playing = !playing;
  updatePreviews();
});
reducedMotion.addEventListener('change', event => {
  playing = !event.matches;
  updatePreviews();
});

for (const model of document.querySelectorAll('.model')) {
  const button = model.querySelector('.open-model');
  button.hidden = false;
  button.addEventListener('click', () => {
    viewer.querySelector('#viewer-title').textContent = model.querySelector('h3').textContent;
    viewer.querySelector('.viewer-caption').textContent = model.querySelector('p').textContent;
    viewerStage.replaceChildren(model.querySelector('.preview').cloneNode(true));
    viewer.showModal();
  });
}

viewer.addEventListener('close', () => viewerStage.replaceChildren());

const copy = document.querySelector('.copy');
const status = document.querySelector('#copy-status');
const handle = document.querySelector('#contact strong');

function selectHandle() {
  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNodeContents(handle);
  selection.removeAllRanges();
  selection.addRange(range);
  if (document.execCommand('copy')) {
    selection.removeAllRanges();
    return 'Copied ' + handle.textContent;
  }
  return 'Handle selected. Copy it with your keyboard.';
}

copy.hidden = false;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(handle.textContent);
    status.textContent = 'Copied ' + handle.textContent;
  } catch {
    status.textContent = selectHandle();
  }
});
