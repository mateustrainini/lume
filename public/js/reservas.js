var form = document.getElementById('form-reserva');
var msg = document.getElementById('msg');
form.data.min = new Date().toISOString().slice(0, 10); // não deixa escolher data passada

form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    msg.classList.remove('success', 'error');
    msg.textContent = 'Enviando...';
    var dados = {
        nome: form.nome.value,
        telefone: form.telefone.value,
        data: form.data.value,
        horario: form.horario.value,
        pessoas: Number(form.pessoas.value),
        observacoes: form.observacoes.value
    };
    fetch('/api/reservas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
    })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
            if (res.ok) {
                msg.classList.add('success');
                msg.textContent = 'Pedido enviado. O restaurante confirma por telefone.';
                form.reset();
            } else {
                msg.classList.add('error');
                msg.textContent = res.j.erro || 'Erro ao enviar.';
            }
        })
        .catch(function () {
            msg.classList.add('error');
            msg.textContent = 'Sem conexão com o servidor. Tente de novo ou ligue para o restaurante.';
        });
});