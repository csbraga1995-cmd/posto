# Documentacao da API do Posto

## Regra geral de resposta

Todas as rotas devem retornar:

```json
{
  "dados": [],
  "statusCode": 200,
  "mensagem": "sucesso"
}
```

- `dados`: sempre lista (mesmo vazia)
- `statusCode`: `200`, `400`, `500`
- `mensagem`: `sucesso`, `fail`, `error`

## Header obrigatorio (todas as rotas)

| Chave | Tipo | Obrigatorio | Exemplo |
|---|---|---|---|
| `apiKey` | string | Sim | `minha_chave_local` |

---

## `GET /api/obter_resumo_posto`

### Entrada esperada

- Sem body
- Apenas header `apiKey`

### Saida esperada em `dados[]` (1 item)

| Chave | Tipo | Obrigatorio |
|---|---|---|
| `nome_posto` | string | Sim |
| `cnpj` | string | Sim |
| `cidade` | string | Sim |
| `uf` | string | Sim |
| `total_bombas_ativas` | integer | Sim |
| `total_tanques_monitorados` | integer | Sim |
| `faturamento_dia` | number | Sim |
| `total_abastecimentos_dia` | integer | Sim |
| `litros_vendidos_dia` | number | Sim |
| `preco_medio_litro` | number | Sim |

---

## `GET /api/listar_bombas`

### Entrada esperada

- Sem body
- Apenas header `apiKey`

### Saida esperada em `dados[]`

| Chave | Tipo | Obrigatorio |
|---|---|---|
| `id_bomba` | integer | Sim |
| `codigo_bomba` | string | Sim |
| `tipo_combustivel` | string | Sim |
| `status` | string | Sim |
| `litros_dia` | number | Sim |

---

## `GET /api/listar_tanques`

### Entrada esperada

- Sem body
- Apenas header `apiKey`

### Saida esperada em `dados[]`

| Chave | Tipo | Obrigatorio |
|---|---|---|
| `id_tanque` | integer | Sim |
| `codigo_tanque` | string | Sim |
| `tipo_combustivel` | string | Sim |
| `capacidade_total_litros` | number | Sim |
| `volume_atual_litros` | number | Sim |
| `percentual_ocupacao` | number | Sim |
| `status` | string | Sim |

---

## `GET /api/listar_precos_combustiveis`

### Entrada esperada

- Sem body
- Apenas header `apiKey`

### Saida esperada em `dados[]`

| Chave | Tipo | Obrigatorio |
|---|---|---|
| `id_preco` | integer | Sim |
| `tipo_combustivel` | string | Sim |
| `preco_litro` | number | Sim |
| `data_inicio_vigencia` | string (`YYYY-MM-DD`) | Sim |

---

## `GET /api/listar_abastecimentos_hoje`

### Entrada esperada

- Sem body
- Apenas header `apiKey`

### Saida esperada em `dados[]`

| Chave | Tipo | Obrigatorio |
|---|---|---|
| `id_abastecimento` | integer | Sim |
| `bomba` | string | Sim |
| `tipo_combustivel` | string | Sim |
| `litros` | number | Sim |
| `valor_total` | number | Sim |
| `forma_pagamento` | string | Sim |
| `frentista` | string | Sim |
| `horario` | string (`HH:mm`) | Sim |
| `status` | string | Sim |

---

## `POST /api/registrar_abastecimento`

### Entrada esperada (body JSON)

| Chave | Tipo | Obrigatorio |
|---|---|---|
| `posto_id` | integer | Sim |
| `bomba_id` | integer | Sim |
| `tipo_combustivel` | string | Sim |
| `litros` | number | Sim |
| `valor_total` | number | Sim |
| `forma_pagamento` | string | Sim |
| `frentista` | string | Sim |
| `placa_veiculo` | string | Nao |

### Exemplo de body

```json
{
  "posto_id": 1,
  "bomba_id": 3,
  "tipo_combustivel": "Etanol",
  "litros": 20.5,
  "valor_total": 82.0,
  "forma_pagamento": "Pix",
  "frentista": "Joao",
  "placa_veiculo": "ABC1D23"
}
```

### Saida esperada em `dados[]`

| Chave | Tipo | Obrigatorio |
|---|---|---|
| `id_abastecimento` | integer | Sim |
| `posto_id` | integer | Sim |
| `bomba_id` | integer | Sim |
| `tipo_combustivel` | string | Sim |
| `litros` | number | Sim |
| `valor_total` | number | Sim |
| `forma_pagamento` | string | Sim |
| `frentista` | string | Sim |
| `placa_veiculo` | string | Nao |
| `status` | string | Sim |
