const grid     = document.getElementById('cert-grid');
const emptyMsg = document.getElementById('empty-msg');

function renderCards(list) {
  grid.innerHTML = '';

  if (list.length === 0) {
    emptyMsg.style.display = 'block';
    return;
  }
  emptyMsg.style.display = 'none';

  const total  = list.length;
  const cardW  = 260;
  const stepX  = 80;
  const stepY  = 30;

  const stackW = cardW + stepX * (total - 1);
  const containerW = grid.clientWidth || window.innerWidth;
  const startX = (containerW - stackW) / 2;

  // La primera tarjeta empieza abajo, las siguientes suben
  const containerH = 340 + stepY * (total - 1) + 40;
  grid.style.height = containerH + 'px';

  list.forEach((cert, i) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.setAttribute('data-index', i % 8);

    const tx = startX + stepX * i;
    const ty = stepY * (total - 1 - i); // invertido: izq=abajo, der=arriba
    const baseTransform = `translate(${tx}px, ${ty}px)`;

    card.style.left   = '0';
    card.style.top    = '0';
    card.style.zIndex = i + 1;
    card.style.transform = baseTransform;
    card.style.setProperty('--base-transform', baseTransform);

    card.innerHTML = `
      <h2>${cert.name}</h2>
      <p>${cert.description}</p>
    `;

    card.addEventListener('click', () => {
      window.open(cert.link, '_blank', 'noopener,noreferrer');
    });

    grid.appendChild(card);
  });
}

renderCards(certifications);

// Re-centrar si cambia el tamaño de la ventana
window.addEventListener('resize', () => renderCards(certifications));
