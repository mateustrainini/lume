// server.js — Express local + compatível com Vercel (serverless)
const express = require('express');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const app = express();
app.use(express.json());

// CORS para desenvolvimento local
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

// Cliente Supabase (usa service key — só server-side)
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

// -------- ROTAS API --------

// =================== GET /api/cardapio ===================
app.get('/api/cardapio', async (req, res) => {
  const { data, error } = await supabase
    .from('pratos')
    .select('categoria, nome, descricao, preco')
    .eq('ativo', true)
    .order('ordem');

  if (error) return res.status(500).json({ erro: 'Erro ao buscar o cardápio.' });
  res.json(data);
});

// =================== GET /api/bebidas ===================
app.get('/api/bebidas', async (req, res) => {
  const { data, error } = await supabase
    .from('bebidas')
    .select('categoria, nome, descricao, preco')
    .eq('ativo', true)
    .order('ordem');

  if (error) return res.status(500).json({ erro: 'Erro ao buscar o cardápio de bebidas.' });
  res.json(data);
});

// =================== POST /api/reservas ===================
app.post('/api/reservas', async (req, res) => {
  const { nome, telefone, data, horario, pessoas, observacoes } = req.body || {};

  if (!nome || !telefone || !data || !horario || !pessoas) {
    return res.status(400).json({ erro: 'Preencha nome, telefone, data, horário e número de pessoas.' });
  }
  if (pessoas < 1 || pessoas > 12) {
    return res.status(400).json({ erro: 'Para mais de 12 pessoas, ligue para o restaurante.' });
  }
  if (new Date(data + 'T23:59:59') < new Date()) {
    return res.status(400).json({ erro: 'Escolha uma data a partir de hoje.' });
  }

  const { error } = await supabase.from('reservas').insert({
    nome, telefone, data, horario, pessoas, observacoes: observacoes || null,
  });

  if (error) return res.status(500).json({ erro: 'Não foi possível salvar a reserva.' });
  res.status(201).json({ ok: true });
});

// =================== POST /api/contato ==========================
app.post('/api/contato', async (req, res) => {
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
});

// -------- SERVE ESTÁTICOS (local) --------
// No Vercel, os arquivos em /public são servidos automaticamente pela configuração
if (process.env.NODE_ENV !== 'production') {
  const path = require('path');
  app.use(express.static(path.join(__dirname, 'public')));
  // SPA fallback (opcional)
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
  });
}

// -------- EXPORT PARA VERCEL --------
// Vercel usa o handler da função serverless
module.exports = app;

// -------- INÍCIO LOCAL --------
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`🚀 Servidor local rodando em http://localhost:${PORT}`);
    console.log(`   API: http://localhost:${PORT}/api/cardapio`);
  });
}