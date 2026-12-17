const sobre = document.getElementById('sobre');
const carta = document.getElementById('carta');
const btnCerrar = document.getElementById('btnCerrar');
const contenedorDestellos = document.getElementById('destellos');

sobre.addEventListener('click', () => {
  sobre.classList.add('abierto');

  setTimeout(() => {
    sobre.classList.add('oculto');
    carta.style.display = 'block';

    setTimeout(() => {
      carta.classList.add('visible');
    }, 50);
  }, 450);
});

btnCerrar.addEventListener('click', () => {
  carta.classList.remove('visible');

  setTimeout(() => {
    carta.style.display = 'none';
    sobre.classList.remove('oculto');

    setTimeout(() => {
      sobre.classList.remove('abierto');
    }, 50);
  }, 450);
});

const simbolos = ['✦', '♥', '✿', '·'];
for (let i = 0; i < 18; i++) {
  const particula = document.createElement('span');
  particula.classList.add('particula');
  particula.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
  particula.style.left = `${Math.random() * 100}%`;
  particula.style.animationDuration = `${8 + Math.random() * 10}s`;
  particula.style.animationDelay = `${Math.random() * 8}s`;
  particula.style.fontSize = `${10 + Math.random() * 14}px`;
  contenedorDestellos.appendChild(particula);
}
