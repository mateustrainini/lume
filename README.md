# Lume

Site institucional para o restaurante **Lume**, no Cambuí, em Campinas (SP). O projeto apresenta o restaurante, exibe o cardápio e recebe pedidos de reserva online.

A identidade visual gira em torno do nome: o fundo é escuro e uma luz âmbar acompanha o cursor, revelando um padrão de ladrilho hidráulico, inspirado no espaço do restaurante.

> **Status:** em desenvolvimento. Os pratos do cardápio, além do couvert, são exemplos.

## Funcionalidades

- Páginas: Início, Cardápio, O Lume, Reservas e Contato
- Cardápio carregado do banco de dados, com versão reserva em JSON caso a API não responda
- Formulário de reservas com validação no front e no back
- Layout responsivo, foco visível no teclado e animação reduzida para quem prefere
- Cabeçalho e rodapé compartilhados entre as páginas

## Tecnologias

- **Front-end:** HTML, CSS e JavaScript puros
- **Back-end:** Node.js (funções serverless)
- **Banco de dados:** Supabase (PostgreSQL)
- **Hospedagem:** Vercel

## Estrutura

```
lume/
├── public/                  site estático
│   ├── index.html, cardapio.html, reservas.html, o-lume.html, contato.html
│   ├── css/style.css
│   ├── js/                  layout.js, luz.js, cardapio.js, reservas.js
│   └── data/cardapio.json   cardápio reserva
├── api/                     cada arquivo vira uma rota
│   ├── _supabase.js         conexão com o Supabase
│   ├── cardapio.js          GET  /api/cardapio
│   └── reservas.js          POST /api/reservas
├── supabase/schema.sql      tabelas e dados iniciais
├── package.json
└── .env
```

## Como rodar

### 1. Banco de dados

1. Crie um projeto no [Supabase](https://supabase.com).
2. Abra o **SQL Editor** e execute o conteúdo de `supabase/schema.sql`.
3. Em **Settings > API**, copie a *Project URL* e a chave `service_role`.

### 2. Variáveis de ambiente

Copie o arquivo de exemplo e preencha:

```
SUPABASE_URL=
SUPABASE_SERVICE_KEY=
```

> A chave `service_role` dá acesso total ao banco. Ela é usada apenas no servidor (pasta `api/`) e nunca deve ser enviada ao GitHub ou usada no front-end.

### 3. Executar localmente

```bash
npm install
npx vercel dev
```

O site abre em `http://localhost:3000`.

## API

| Método | Rota            | Descrição                                          |
|--------|-----------------|----------------------------------------------------|
| GET    | `/api/cardapio` | Lista os pratos ativos, ordenados                  |
| POST   | `/api/reservas` | Registra um pedido de reserva (status `pendente`)  |

## Roadmap

- [x] Estrutura, identidade visual, Início, Cardápio e Reservas
- [ ] Páginas O Lume e Contato (história, fotos, mapa e horários)
- [ ] Painel do dono: login, edição de pratos e gestão de reservas
- [ ] SEO local (dados estruturados `Restaurant`) e otimização de imagens
- [ ] Domínio próprio

## Autor

Desenvolvido por Mateus Trainini.
