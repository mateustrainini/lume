// A luz do Lume segue o mouse (ou o dedo) — pode ser desativada pelo usuário
var raiz = document.documentElement;
var toggleBtn = document.querySelector('.luz-slider');
var CHAVE = 'lume-luz-ativa';

function mover(x, y) {
  raiz.style.setProperty('--x', x + 'px');
  raiz.style.setProperty('--y', y + 'px');
}

function aplicarPreferencia(ativa) {
  if (ativa) {
    // Liga: adiciona listener E restaura o background radial + ladrilho
    window.addEventListener('pointermove', onPointerMove);
    raiz.style.setProperty('--luz-opacidade', '0.22');
    raiz.style.setProperty('--ladrilho-opacidade', '0.55');
    toggleBtn.setAttribute('aria-label', 'Desativar luz');
    toggleBtn.setAttribute('aria-checked', 'true');
  } else {
    // Desliga: remove listener E zera a opacidade da luz + ladrilho (somem completamente)
    window.removeEventListener('pointermove', onPointerMove);
    raiz.style.setProperty('--luz-opacidade', '0');
    raiz.style.setProperty('--ladrilho-opacidade', '0');
    toggleBtn.setAttribute('aria-label', 'Ativar luz');
    toggleBtn.setAttribute('aria-checked', 'false');
  }
  localStorage.setItem(CHAVE, ativa ? '1' : '0');
}

function onPointerMove(ev) {
  mover(ev.clientX, ev.clientY);
}

// Inicialização
var salva = localStorage.getItem(CHAVE);
var ativa = salva === null ? true : salva === '1';

if (toggleBtn) {
  toggleBtn.addEventListener('click', function () {
    var pressionado = toggleBtn.getAttribute('aria-checked') === 'true';
    aplicarPreferencia(!pressionado);
  });
}

// Aplica preferência inicial
aplicarPreferencia(ativa);