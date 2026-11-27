// GET /api/cardapio -> lista os pratos ativos
const supabase = require('./_supabase');

module.exports = async (req, res) => {
  const { data, error } = await supabase
    .from('pratos')
    .select('categoria, nome, descricao, preco')
    .eq('ativo', true)
    .order('ordem');

  if (error) return res.status(500).json({ erro: 'Erro ao buscar o cardápio.' });
  res.status(200).json(data);
};
