create table if not exists postos (
  id serial primary key,
  nome_posto varchar(150) not null,
  cnpj varchar(18) not null unique,
  endereco varchar(200),
  cidade varchar(80) not null,
  uf char(2) not null,
  data_atualizacao timestamp not null default now()
);

create table if not exists bombas (
  id serial primary key,
  posto_id int not null references postos(id),
  codigo_bomba varchar(20) not null,
  tipo_combustivel varchar(40) not null,
  status varchar(30) not null,
  litros_dia numeric(10,2) not null default 0,
  data_atualizacao timestamp not null default now(),
  unique (posto_id, codigo_bomba)
);

create table if not exists tanques (
  id serial primary key,
  posto_id int not null references postos(id),
  codigo_tanque varchar(20) not null,
  tipo_combustivel varchar(40) not null,
  capacidade_total_litros numeric(12,2) not null,
  volume_atual_litros numeric(12,2) not null,
  percentual_ocupacao numeric(6,2) not null,
  status varchar(30) not null,
  data_atualizacao timestamp not null default now(),
  unique (posto_id, codigo_tanque)
);

create table if not exists precos_combustiveis (
  id serial primary key,
  posto_id int not null references postos(id),
  tipo_combustivel varchar(40) not null,
  preco_litro numeric(10,3) not null,
  data_inicio_vigencia date not null,
  data_fim_vigencia date,
  data_atualizacao timestamp not null default now()
);

create table if not exists abastecimentos (
  id serial primary key,
  posto_id int not null references postos(id),
  bomba_id int not null references bombas(id),
  tipo_combustivel varchar(40) not null,
  litros numeric(10,3) not null,
  valor_total numeric(12,2) not null,
  forma_pagamento varchar(30) not null,
  placa_veiculo varchar(8),
  data_abastecimento timestamp not null default now()
);

create index if not exists idx_bombas_posto_id on bombas(posto_id);
create index if not exists idx_tanques_posto_id on tanques(posto_id);
create index if not exists idx_precos_posto_id on precos_combustiveis(posto_id);
create index if not exists idx_abastecimentos_posto_id on abastecimentos(posto_id);
create index if not exists idx_abastecimentos_data on abastecimentos(data_abastecimento);
