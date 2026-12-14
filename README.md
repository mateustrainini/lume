# Lume

Site institucional do restaurante **Lume**, no Cambuí, em Campinas (SP). Apresenta o restaurante, os cardápios e formulários de reserva e contato.

A identidade visual usa um fundo escuro e uma luz âmbar que acompanha o cursor, revelando um padrão de ladrilho hidráulico inspirado no espaço do restaurante.

> **Status:** em desenvolvimento. Os pratos e as bebidas cadastrados no banco são exemplos.

## Funcionalidades

- Páginas: Início, Cardápio, Bebidas, O Lume, Reservas e Contato
- Cardápios de pratos e bebidas carregados do Supabase
- Formulários de reserva e contato que salvam os pedidos no Supabase
- Layout responsivo, foco visível no teclado e animação reduzida para quem prefere
- Cabeçalho e rodapé compartilhados entre as páginas

> As mensagens de Contato são salvas no banco; no momento, não são encaminhadas para e-mail ou outro serviço.

## Tecnologias

- **Front-end:** HTML, CSS e JavaScript
- **Back-end:** Node.js com Express para desenvolvimento local e funções serverless para a Vercel
- **Banco de dados:** Supabase (PostgreSQL)
- **Hospedagem:** Vercel

## Estrutura

```
lume/
├── public/                  páginas, estilos e scripts do site
├── api/                     funções serverless da Vercel
│   ├── _supabase.js         conexão com o Supabase
│   ├── bebidas.js           GET  /api/bebidas
│   ├── cardapio.js          GET  /api/cardapio
│   ├── contato.js           POST /api/contato
│   └── reservas.js          POST /api/reservas
├── server.js                servidor Express para uso local
├── supabase/schema.sql      tabelas e dados iniciais
├── package.json
└── vercel.json              configuração de rotas da Vercel
```

## Como rodar localmente

### 1. Preparar o Supabase

1. Crie um projeto no [Supabase](https://supabase.com).
2. No **SQL Editor**, execute o conteúdo de `supabase/schema.sql`. O script cria as tabelas `pratos`, `bebidas`, `reservas` e `contatos`, com dados de exemplo para os cardápios.
3. Em **Settings > API**, obtenha a URL do projeto e a chave `service_role`.

### 2. Configurar as variáveis de ambiente

O projeto não inclui um arquivo `.env.example`. Crie um arquivo `.env` na raiz para executar com Express:

```env
SUPABASE_URL=https://seu-projeto.supabase.co
SUPABASE_SERVICE_KEY=sua-chave-service-role
```

A chave `service_role` dá acesso amplo ao banco. Mantenha-a apenas no servidor e nunca a envie ao Git ou ao front-end.

Para executar com a Vercel, configure as mesmas variáveis no projeto Vercel. Em um projeto vinculado, você também pode baixá-las para `.env.local` com `npx vercel env pull .env.local`; esse arquivo é ignorado pelo Git.

### 3. Escolher como iniciar

Instale as dependências uma vez:

```bash
npm install
```

É necessário ter Node.js 26.x e npm instalados, conforme indicado em `package.json`.

**Opção A — servidor Express (`npm run dev` ou `npm start`)**

```bash
npm run dev
# ou: npm start
```

Os dois scripts iniciam `server.js`, que serve os arquivos de `public/` e implementa as rotas da API localmente. O endereço padrão é `http://localhost:3000`.

**Opção B — ambiente local da Vercel (`npx vercel dev`)**

```bash
npx vercel dev
```

Esse comando executa o ambiente de desenvolvimento da Vercel, servindo o site e as funções da pasta `api/`. Se o projeto ainda não estiver vinculado à Vercel, siga as instruções do CLI para vinculá-lo. O endereço padrão também é `http://localhost:3000`.

Execute apenas uma opção por vez se ambas usarem a porta 3000.

## API

| Método | Rota             | Descrição                                             |
|--------|------------------|-------------------------------------------------------|
| GET    | `/api/cardapio`  | Lista os pratos ativos, ordenados                     |
| GET    | `/api/bebidas`   | Lista as bebidas ativas, ordenadas                    |
| POST   | `/api/reservas`  | Registra um pedido de reserva (status `pendente`)     |
| POST   | `/api/contato`   | Salva uma mensagem de contato no banco                |

## Autor

Desenvolvido por Mateus Trainini.
