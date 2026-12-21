const viewer = document.querySelector('#image-viewer');
const viewerImage = document.querySelector('#viewer-image');
const viewerTitle = document.querySelector('#viewer-title');
let lastImageLink;

for (const link of document.querySelectorAll('.screenshot-link')) {
  link.addEventListener('click', event => {
    if (typeof viewer.showModal !== 'function' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    lastImageLink = link;
    const image = link.querySelector('img');
    viewerImage.src = link.href;
    viewerImage.alt = image.alt;
    viewerTitle.textContent = link.closest('figure')?.querySelector('figcaption')?.firstChild?.textContent?.trim() || image.alt;
    viewer.showModal();
  });
}
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => {
  lastImageLink?.focus({ preventScroll: true });
  viewerImage.removeAttribute('src');
});

const header = document.querySelector('.site-header');
const navigation = document.querySelector('.chapter-nav');
const links = [...navigation.querySelectorAll('a')];
const chapters = links.map(link => document.querySelector(link.hash));
let pending = false;

function setOffsets() {
  const height = Math.ceil(header.getBoundingClientRect().height);
  navigation.style.top = `${height}px`;
  document.documentElement.style.setProperty('--anchor-offset', `${height + navigation.offsetHeight + 24}px`);
}
function updateNavigation() {
  pending = false;
  const cutoff = header.offsetHeight + navigation.offsetHeight + 48;
  let current;
  for (const section of chapters) if (section.getBoundingClientRect().top <= cutoff) current = section;
  for (const link of links) {
    if (current && link.hash === `#${current.id}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', () => {
  if (!pending) { pending = true; requestAnimationFrame(updateNavigation); }
}, { passive: true });
window.addEventListener('resize', () => { setOffsets(); updateNavigation(); });
window.addEventListener('load', () => { setOffsets(); updateNavigation(); });
setOffsets();
updateNavigation();
