document.addEventListener('DOMContentLoaded', () => {
  
  const container  = document.querySelector('#about .type-options');
  const presencial = document.getElementById('presencial');
  const online     = document.getElementById('online');

  if (!container || !presencial || !online) return;

  container.addEventListener('click', (event) => {
    event.preventDefault();
    const rect   = container.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const half   = rect.width / 2;

    const isPresencial = clickX < half;

    presencial.checked = isPresencial;
    online.checked     = !isPresencial;
  }, true);
});