# Frontend do Posto

Projeto frontend em React + Vite para painel de posto de gasolina.

## Requisitos

- Node.js 18+
- npm 9+

## Executar localmente

```bash
npm install
npm run dev
```

## Variaveis de ambiente

Arquivo `.env`:

```env
MOODO_MOCK=true
URL_API=http://localhost:8000
API_KEY=sua_api_key_aqui
```

- `MOODO_MOCK=true`: usa dados mockados no frontend.
- `MOODO_MOCK=false`: chama a API real em `URL_API`.

## Documentacao gerada

- Collection Postman: `docs/postman/posto-api.collection.json`
- Contrato da API: `docs/documentacao_api.md`
- Estrutura do banco PostgreSQL: `docs/banco/estrutura_postgres.sql`
