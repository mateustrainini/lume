# Site LUME – Plano (HTML/CSS/JS + Node + Supabase, deploy na Vercel)

Estrutura: `public/` = site estático | `api/` = funções Node (cada arquivo vira /api/nome) | `supabase/schema.sql` = tabelas

## Fase 1 – Base (FEITA)
- [x] Front: identidade, layout.js (cabeçalho/rodapé), Início, Cardápio (API + fallback em JSON), Reservas (formulário)
- [x] Back: api/cardapio.js (GET), api/reservas.js (POST), schema.sql

## Fase 2 – Ligar tudo (você precisa fazer)
1. Supabase: criar projeto > SQL Editor > colar e rodar `supabase/schema.sql`
2. Settings > API: copiar a Project URL e a chave `service_role`
3. Local: copiar `.env.example` para `.env`, preencher, `npm install`, `npx vercel dev`
4. Vercel: importar o repositório do GitHub e cadastrar as 2 variáveis em Settings > Environment Variables
5. Testar: enviar uma reserva e ver a linha aparecer na tabela `reservas`

## Fase 3 – Conteúdo e páginas
- [ ] Fotos, textos do chef, horários e cardápio real (substituir os pratos de exemplo na tabela `pratos`)
- [ ] o-lume.html e contato.html (mapa, horários)

## Fase 4 – Painel do dono
- [ ] Login (Supabase Auth), editar pratos, listar e confirmar reservas, e-mail de aviso

## Fase 5 – Publicação
- [ ] SEO local (schema.org Restaurant), imagens WebP, testes no celular, domínio
