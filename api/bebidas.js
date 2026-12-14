// GET /api/bebidas -> lista as bebidas ativas
const supabase = require('./_supabase');

module.exports = async (req, res) => {
  const { data, error } = await supabase
    .from('bebidas')
    .select('categoria, nome, descricao, preco')
    .eq('ativo', true)
    .order('ordem');

  if (error) return res.status(500).json({ erro: 'Erro ao buscar o cardápio de bebidas.' });
  res.status(200).json(data);
};
