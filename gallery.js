const viewer = document.querySelector('#photo-viewer');
const fullImage = viewer.querySelector('img');
document.querySelectorAll('.gallery a').forEach(link => {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (typeof viewer.showModal !== 'function') return;
    event.preventDefault();
    fullImage.src = link.href;
    fullImage.alt = link.querySelector('img').alt;
    viewer.showModal();
  });
});
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});

if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('revealed');
      reveal.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.collection h3, .collection .gallery a').forEach(element => {
    reveal.observe(element);
  });
}
