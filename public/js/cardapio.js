// Busca o cardápio na API; se ela não responder (ex.: teste local), usa data/cardapio.json
var lista = document.getElementById('lista');

function el(tag, texto, classe) {
  var e = document.createElement(tag);
  if (texto) e.textContent = texto;
  if (classe) e.className = classe;
  return e;
}

function buscar() {
  return fetch('/api/cardapio')
    .then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
    .catch(function () { return fetch('data/cardapio.json').then(function (r) { return r.json(); }); });
}

buscar().then(function (pratos) {
  var grupos = {};
  pratos.forEach(function (p) { (grupos[p.categoria] = grupos[p.categoria] || []).push(p); });

  Object.keys(grupos).forEach(function (cat) {
    var bloco = el('div', '', 'categoria');
    bloco.appendChild(el('h2', cat));
    var ul = el('ul');
    grupos[cat].forEach(function (p) {
      var li = el('li');
      var linha = el('div', '', 'linha');
      linha.appendChild(el('strong', p.nome));
      if (p.preco) linha.appendChild(el('span', 'R$ ' + Number(p.preco).toFixed(2).replace('.', ','), 'preco'));
      li.appendChild(linha);
      li.appendChild(el('p', p.descricao));
      ul.appendChild(li);
    });
    bloco.appendChild(ul);
    lista.appendChild(bloco);
  });
}).catch(function () {
  lista.textContent = 'Não foi possível carregar o cardápio. Tente de novo em instantes.';
});
