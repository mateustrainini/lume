// Conexão com o Supabase. A chave fica só no servidor (variáveis de ambiente), nunca no front.
const { createClient } = require('@supabase/supabase-js');
module.exports = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY);
