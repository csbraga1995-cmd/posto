export const respostaResumoPosto = {
  dados: [
    {
      nome_posto: "Posto Central",
      cnpj: "12.345.678/0001-99",
      cidade: "Sao Paulo",
      uf: "SP",
      total_bombas_ativas: 6,
      total_tanques_monitorados: 4,
      faturamento_dia: 18420.5,
      total_abastecimentos_dia: 56,
      litros_vendidos_dia: 4150,
      preco_medio_litro: 5.12
    }
  ],
  statusCode: 200,
  mensagem: "sucesso"
};

export const respostaBombas = {
  dados: [
    {
      id_bomba: 1,
      codigo_bomba: "B-01",
      tipo_combustivel: "Gasolina Comum",
      status: "Ativa",
      litros_dia: 980
    },
    {
      id_bomba: 2,
      codigo_bomba: "B-02",
      tipo_combustivel: "Gasolina Aditivada",
      status: "Ativa",
      litros_dia: 630
    },
    {
      id_bomba: 3,
      codigo_bomba: "B-03",
      tipo_combustivel: "Etanol",
      status: "Ativa",
      litros_dia: 720
    },
    {
      id_bomba: 4,
      codigo_bomba: "B-04",
      tipo_combustivel: "Diesel S10",
      status: "Ativa",
      litros_dia: 900
    },
    {
      id_bomba: 5,
      codigo_bomba: "B-05",
      tipo_combustivel: "Diesel Comum",
      status: "Em Manutencao",
      litros_dia: 0
    },
    {
      id_bomba: 6,
      codigo_bomba: "B-06",
      tipo_combustivel: "Etanol",
      status: "Ativa",
      litros_dia: 920
    }
  ],
  statusCode: 200,
  mensagem: "sucesso"
};

export const respostaTanques = {
  dados: [
    {
      id_tanque: 1,
      codigo_tanque: "T-01",
      tipo_combustivel: "Gasolina Comum",
      capacidade_total_litros: 20000,
      volume_atual_litros: 9200,
      percentual_ocupacao: 46,
      status: "Normal"
    },
    {
      id_tanque: 2,
      codigo_tanque: "T-02",
      tipo_combustivel: "Etanol",
      capacidade_total_litros: 15000,
      volume_atual_litros: 5800,
      percentual_ocupacao: 38.7,
      status: "Normal"
    },
    {
      id_tanque: 3,
      codigo_tanque: "T-03",
      tipo_combustivel: "Diesel S10",
      capacidade_total_litros: 30000,
      volume_atual_litros: 8200,
      percentual_ocupacao: 27.3,
      status: "Alerta"
    },
    {
      id_tanque: 4,
      codigo_tanque: "T-04",
      tipo_combustivel: "Gasolina Aditivada",
      capacidade_total_litros: 18000,
      volume_atual_litros: 9100,
      percentual_ocupacao: 50.6,
      status: "Normal"
    }
  ],
  statusCode: 200,
  mensagem: "sucesso"
};

export const respostaPrecosCombustiveis = {
  dados: [
    {
      id_preco: 1,
      tipo_combustivel: "Gasolina Comum",
      preco_litro: 5.69,
      data_inicio_vigencia: "2026-04-25"
    },
    {
      id_preco: 2,
      tipo_combustivel: "Gasolina Aditivada",
      preco_litro: 5.89,
      data_inicio_vigencia: "2026-04-25"
    },
    {
      id_preco: 3,
      tipo_combustivel: "Etanol",
      preco_litro: 3.99,
      data_inicio_vigencia: "2026-04-25"
    },
    {
      id_preco: 4,
      tipo_combustivel: "Diesel S10",
      preco_litro: 6.19,
      data_inicio_vigencia: "2026-04-25"
    }
  ],
  statusCode: 200,
  mensagem: "sucesso"
};

export const respostaAbastecimentosHoje = {
  dados: [
    {
      id_abastecimento: 4501,
      bomba: "Bomba 03",
      tipo_combustivel: "Gasolina Comum",
      litros: 32.5,
      valor_total: 191.42,
      forma_pagamento: "Cartao",
      frentista: "Joao",
      horario: "10:24",
      status: "Finalizado"
    },
    {
      id_abastecimento: 4502,
      bomba: "Bomba 02",
      tipo_combustivel: "Etanol",
      litros: 25,
      valor_total: 112.25,
      forma_pagamento: "Pix",
      frentista: "Maria",
      horario: "10:15",
      status: "Finalizado"
    },
    {
      id_abastecimento: 4503,
      bomba: "Bomba 01",
      tipo_combustivel: "Diesel S10",
      litros: 45.1,
      valor_total: 287.38,
      forma_pagamento: "Faturado",
      frentista: "Carlos",
      horario: "09:58",
      status: "Finalizado"
    },
    {
      id_abastecimento: 4504,
      bomba: "Bomba 04",
      tipo_combustivel: "Gasolina Aditivada",
      litros: 38.2,
      valor_total: 224.78,
      forma_pagamento: "Cartao",
      frentista: "Joao",
      horario: "09:42",
      status: "Finalizado"
    },
    {
      id_abastecimento: 4505,
      bomba: "Bomba 03",
      tipo_combustivel: "Etanol",
      litros: 20,
      valor_total: 89.8,
      forma_pagamento: "Pix",
      frentista: "Maria",
      horario: "09:30",
      status: "Finalizado"
    }
  ],
  statusCode: 200,
  mensagem: "sucesso"
};
