// POST /api/contato -> salva uma mensagem enviada ao restaurante
const supabase = require('./_supabase');

module.exports = async(req, res) => {
    if (req.method !== 'POST') return res.status(405).json({ erro: 'Método não permitido.' });

    const { nome, telefone, mensagem } = req.body || {};

    if (!nome || !telefone || !mensagem) {
        return res.status(400).json({ erro: 'Preencha nome, telefone e mensagem.' });
    }

    const { error } = await supabase.from('contatos').insert({
        nome,
        telefone,
        mensagem,
    });

    if (error) return res.status(500).json({ erro: 'Não foi possível salvar a mensagem.' });
    res.status(201).json({ ok: true });
}