let form = document.getElementById('form-reserva');
let msg = document.getElementById('msg');

form.addEventListener('submit', e => {
    e.preventDefault();

    msg.textContent = "Enviando..."

    let dados = {
        nome: form.nome.value,
        telefone: form.telefone.value,
        mensagem: form.mensagem.value
    }

    // implementar função de envio de mensagem ao restaurante

    fetch('/api/contato', {
        method: "POST",
        body: JSON.stringify(dados)
    })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(res => {
            if (res.ok) {
                msg.id += "success";
                msg.textContent = 'Mensagem enviada. O restaurante responderá em breve!';
                form.reset();
            } else {
                msg.id += "error";
                msg.textContent = res.j.erro || 'Erro ao enviar.';
            }
        })
        .catch(function () { msg.textContent = 'Sem conexão com o servidor. Tente de novo ou ligue para o restaurante.'; });
})