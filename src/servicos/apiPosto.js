import {
  respostaAbastecimentosHoje,
  respostaBombas,
  respostaPrecosCombustiveis,
  respostaResumoPosto,
  respostaTanques
} from "../mocks/dadosPosto";

const URL_API = import.meta.env.URL_API ?? "http://localhost:8000";
const API_KEY = import.meta.env.API_KEY ?? "";
const MOODO_MOCK = String(import.meta.env.MOODO_MOCK ?? "true").toLowerCase();

export const modoMockAtivo = MOODO_MOCK === "true";

const tempoAtrasoMockMs = 180;

function atraso(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function normalizarResposta(resposta, statusPadrao = 200) {
  if (!resposta || typeof resposta !== "object") {
    return {
      dados: [],
      statusCode: statusPadrao,
      mensagem: "error"
    };
  }

  return {
    dados: Array.isArray(resposta.dados) ? resposta.dados : [],
    statusCode:
      typeof resposta.statusCode === "number" ? resposta.statusCode : statusPadrao,
    mensagem:
      typeof resposta.mensagem === "string" && resposta.mensagem.trim()
        ? resposta.mensagem
        : statusPadrao >= 400
          ? "fail"
          : "sucesso"
  };
}

async function respostaMock(rota, metodo, corpo) {
  await atraso(tempoAtrasoMockMs);

  const chave = `${metodo.toUpperCase()} ${rota}`;

  switch (chave) {
    case "GET /api/obter_resumo_posto":
      return respostaResumoPosto;
    case "GET /api/listar_bombas":
      return respostaBombas;
    case "GET /api/listar_tanques":
      return respostaTanques;
    case "GET /api/listar_precos_combustiveis":
      return respostaPrecosCombustiveis;
    case "GET /api/listar_abastecimentos_hoje":
      return respostaAbastecimentosHoje;
    case "POST /api/registrar_abastecimento":
      return {
        dados: [
          {
            id_abastecimento: Date.now(),
            ...corpo
          }
        ],
        statusCode: 200,
        mensagem: "sucesso"
      };
    default:
      return {
        dados: [],
        statusCode: 404,
        mensagem: "fail"
      };
  }
}

async function enviarRequisicao(rota, metodo = "GET", corpo = null) {
  if (modoMockAtivo) {
    return normalizarResposta(await respostaMock(rota, metodo, corpo), 200);
  }

  try {
    const resposta = await fetch(`${URL_API}${rota}`, {
      method: metodo,
      headers: {
        "Content-Type": "application/json",
        apiKey: API_KEY
      },
      body: corpo ? JSON.stringify(corpo) : undefined
    });

    const respostaJson = await resposta.json().catch(() => {
      return null;
    });

    return normalizarResposta(respostaJson, resposta.status);
  } catch {
    return {
      dados: [],
      statusCode: 500,
      mensagem: "error"
    };
  }
}

export function obterResumoPosto() {
  return enviarRequisicao("/api/obter_resumo_posto", "GET");
}

export function listarBombas() {
  return enviarRequisicao("/api/listar_bombas", "GET");
}

export function listarTanques() {
  return enviarRequisicao("/api/listar_tanques", "GET");
}

export function listarPrecosCombustiveis() {
  return enviarRequisicao("/api/listar_precos_combustiveis", "GET");
}

export function listarAbastecimentosHoje() {
  return enviarRequisicao("/api/listar_abastecimentos_hoje", "GET");
}

export function registrarAbastecimento(corpo) {
  return enviarRequisicao("/api/registrar_abastecimento", "POST", corpo);
}
