// POST /api/reservas -> grava um pedido de reserva
const supabase = require('./_supabase');

module.exports = async(req, res) => {
    if (req.method !== 'POST') return res.status(405).json({ erro: 'Método não permitido.' });

    const { nome, telefone, data, horario, pessoas, observacoes } = req.body || {};

    if (!nome || !telefone || !data || !horario || !pessoas) {
        return res.status(400).json({ erro: 'Preencha nome, telefone, data, horário e número de pessoas.' });
    }
    if (pessoas < 1 || pessoas > 12) {
        return res.status(400).json({ erro: 'Para mais de 12 pessoas, ligue para o restaurante.' });
    }
    const hoje = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' }); // AAAA-MM-DD
    if (data < hoje) return res.status(400).json({ erro: 'Escolha uma data a partir de hoje.' });

    const { error } = await supabase.from('reservas').insert({
        nome,
        telefone,
        data,
        horario,
        pessoas,
        observacoes: observacoes || null,
    });

    if (error) return res.status(500).json({ erro: 'Não foi possível salvar a reserva.' });
    res.status(201).json({ ok: true });
};