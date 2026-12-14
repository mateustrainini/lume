// Cabeçalho e rodapé iguais em todas as páginas. Dados do restaurante: edite aqui.
var site = {
    nome: 'Lume',
    endereco: 'R. dos Bandeirantes, 66 – Cambuí, Campinas – SP',
    telefone: '(19) 3579-5125',
    telLink: '+551935795125',
    horarios: `<b>Horários:</b> <br>
               Segunda-feira: Fechado <br>
               Terça-feira - Quinta-feira: 12h – 15h  |  19h – 22h <br>
               Sexta-feira e Sábado: 12h – 15h  |  19h – 23h <br>
               Domingo: 12h – 15h`
};
var menu = [
    ['index', 'Início'],
    ['cardapio', 'Cardápio'],
    ['bebidas', 'Bebidas'],
    ['o-lume', 'O Lume'],
    ['reservas', 'Reservas'],
    ['contato', 'Contato']
];
var atual = document.body.dataset.pagina;

var links = menu.map(function(m) {
    return '<a href="' + m[0] + '.html"' + (m[0] === atual ? ' aria-current="page"' : '') + '>' + m[1] + '</a>';
}).join('');

// Ícone de luz (sol) + slider toggle
var iconeLuz = '<span class="luz-icone" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg></span>';

// Botão slider (toggle switch) — verde ligado, cinza desligado
var sliderHTML = '<button class="luz-slider" role="switch" aria-label="Desativar luz" aria-checked="false" title="Alternar luz que segue o cursor">' +
    '<span class="slider-track"></span>' +
    '<span class="slider-thumb"></span>' +
    '</button>';

// Container com ícone + slider
var luzControlHTML = '<div class="luz-control">' + iconeLuz + sliderHTML + '</div>';

document.body.insertAdjacentHTML('afterbegin',
    '<div class="ladrilho" aria-hidden="true"></div>' +
    '<header class="topo"><a class="marca" href="index.html">' + site.nome + '</a><nav>' + links + '</nav>' +
    luzControlHTML + '</header>');

document.body.insertAdjacentHTML('beforeend',
    '<footer class="rodape"><p>' + site.endereco + '</p>' +
    '<p><a href="tel:' + site.telLink + '">' + site.telefone + '</a></p>' +
    '<p>' + site.horarios + '</p></footer>');