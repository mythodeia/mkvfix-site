const viewer = document.querySelector('.viewer');
const screenshot = viewer.querySelector('img');
const zoom = viewer.querySelector('.zoom');

function setZoom(actual) {
  viewer.classList.toggle('actual', actual);
  zoom.textContent = actual ? 'Fit to window' : 'Actual size';
  screenshot.parentElement.scrollTo(0, 0);
}

if (typeof viewer.showModal === 'function') {
  for (const link of document.querySelectorAll('figure a[href$=".webp"]')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      screenshot.src = link.href;
      const thumbnail = link.querySelector('img');
      screenshot.alt = thumbnail.alt;
      // Leave room to zoom even when the entire image fits the display.
      const width = thumbnail.naturalWidth || Number(thumbnail.getAttribute('width'));
      screenshot.style.setProperty('--preview-width', `${width * 0.75}px`);
      viewer.showModal();
      setZoom(false);
    });
  }
}

zoom.addEventListener('click', () => setZoom(!viewer.classList.contains('actual')));
screenshot.addEventListener('click', () => zoom.click());
viewer.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
