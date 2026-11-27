-- Rode no Supabase: SQL Editor > New query > Run
create table pratos (
  id bigint generated always as identity primary key,
  categoria text not null,
  nome text not null,
  descricao text,
  preco numeric(8,2),
  ordem int default 0,
  ativo boolean default true
);

create table reservas (
  id bigint generated always as identity primary key,
  nome text not null,
  telefone text not null,
  data date not null,
  horario time not null,
  pessoas int not null check (pessoas between 1 and 12),
  observacoes text,
  status text not null default 'pendente',
  criado_em timestamptz default now()
);

-- Ninguém acessa direto pelo navegador: só o nosso back (chave de serviço)
alter table pratos enable row level security;
alter table reservas enable row level security;

insert into pratos (categoria, nome, descricao, ordem) values
  ('Couvert', 'Pães da casa', 'Challah e focaccia, com manteiga com flor de sal.', 1),
  ('Couvert', 'Queijos', 'Provolone, queijo de cabra e coalhada.', 2);
