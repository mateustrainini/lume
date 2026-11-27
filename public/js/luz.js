// A luz do Lume segue o mouse (ou o dedo)
var raiz = document.documentElement;
function mover(x, y) {
  raiz.style.setProperty('--x', x + 'px');
  raiz.style.setProperty('--y', y + 'px');
}
window.addEventListener('pointermove', function (ev) { mover(ev.clientX, ev.clientY); });
mover(window.innerWidth * 0.7, window.innerHeight * 0.3);
