let form = document.getElementById('form-contato');
let msg = document.getElementById('msg');

form.addEventListener('submit', e => {
    e.preventDefault();

    msg.classList.remove('success', 'error');
    msg.textContent = "Enviando..."

    let dados = {
        nome: form.nome.value,
        telefone: form.telefone.value,
        mensagem: form.mensagem.value
    }

    // implementar função de envio de mensagem ao restaurante

    fetch('/api/contato', {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
    })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(res => {
            if (res.ok) {
                msg.classList.add('success');
                msg.textContent = 'Mensagem enviada. Obrigado pelo contato!';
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
})