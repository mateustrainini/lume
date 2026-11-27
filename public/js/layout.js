// Cabeçalho e rodapé iguais em todas as páginas. Dados do restaurante: edite aqui.
var site = {
  nome: 'Lume',
  endereco: 'R. dos Bandeirantes, 66 – Cambuí, Campinas – SP',
  telefone: '(19) 3579-5125',
  telLink: '+551935795125',
  horarios: 'Horários a confirmar com o restaurante'
};
var menu = [['index', 'Início'], ['cardapio', 'Cardápio'], ['o-lume', 'O Lume'], ['reservas', 'Reservas'], ['contato', 'Contato']];
var atual = document.body.dataset.pagina;

var links = menu.map(function (m) {
  return '<a href="' + m[0] + '.html"' + (m[0] === atual ? ' aria-current="page"' : '') + '>' + m[1] + '</a>';
}).join('');

document.body.insertAdjacentHTML('afterbegin',
  '<div class="ladrilho" aria-hidden="true"></div>' +
  '<header class="topo"><a class="marca" href="index.html">' + site.nome + '</a><nav>' + links + '</nav></header>');

document.body.insertAdjacentHTML('beforeend',
  '<footer class="rodape"><p>' + site.endereco + '</p>' +
  '<p><a href="tel:' + site.telLink + '">' + site.telefone + '</a></p>' +
  '<p>' + site.horarios + '</p></footer>');
