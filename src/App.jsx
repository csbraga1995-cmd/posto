import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bell,
  CheckCircle2,
  ChevronDown,
  Circle,
  Droplets,
  Fuel,
  Info,
  MapPin,
  Play,
  Receipt,
  Search,
  UserRound
} from "lucide-react";
import {
  listarAbastecimentosHoje,
  listarPrecosCombustiveis,
  listarTanques,
  obterResumoPosto
} from "./servicos/apiPosto";

const nomesFrentistaPadrao = ["Joao", "Maria", "Carlos", "Ana", "Pedro"];

function formatarNumero(valor, casas = 0) {
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas
  }).format(Number(valor || 0));
}

function formatarMoeda(valor) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(Number(valor || 0));
}

function obterClasseCombustivel(tipoCombustivel = "") {
  const nome = String(tipoCombustivel).toLowerCase();

  if (nome.includes("aditivada")) {
    return "aditivada";
  }
  if (nome.includes("etanol")) {
    return "etanol";
  }
  if (nome.includes("diesel")) {
    return "diesel";
  }
  return "comum";
}

function obterPrecoCombustivelPorNome(listaPrecos, termoBusca, valorPadrao) {
  const itemPreco = (listaPrecos ?? []).find((item) => {
    return String(item.tipo_combustivel || "")
      .toLowerCase()
      .includes(termoBusca.toLowerCase());
  });

  return Number(itemPreco?.preco_litro ?? valorPadrao);
}

function converterNumeroEntrada(valorEntrada, valorPadrao = 0) {
  const textoBruto = String(valorEntrada ?? "").trim();
  if (!textoBruto) {
    return valorPadrao;
  }

  const possuiVirgula = textoBruto.includes(",");
  const textoNormalizado = possuiVirgula
    ? textoBruto.replace(/\./g, "").replace(",", ".")
    : textoBruto;
  const numeroConvertido = Number(textoNormalizado.replace(/[^\d.-]/g, ""));

  return Number.isFinite(numeroConvertido) ? numeroConvertido : valorPadrao;
}

function CardIndicador({ icone, tema, titulo, valor, detalhe }) {
  return (
    <article className="card-indicador">
      <div className={`icone-indicador ${tema}`}>{icone}</div>
      <div className="card-indicador-conteudo">
        <span className="indicador-titulo">{titulo}</span>
        <strong className="indicador-valor">{valor}</strong>
        <span className="indicador-detalhe">{detalhe}</span>
      </div>
    </article>
  );
}

function AcaoCard({ numero, titulo, descricao, tema, icone, onClick }) {
  return (
    <button type="button" className={`card-acao ${tema}`} onClick={onClick}>
      <div className={`icone-acao ${tema}`}>{icone}</div>
      <div className="card-acao-conteudo">
        <strong>
          {numero}. {titulo}
        </strong>
        <span>{descricao}</span>
      </div>
      <ArrowRight size={18} strokeWidth={2} />
    </button>
  );
}

function LinhaVazia({ colunas, texto }) {
  return (
    <tr>
      <td className="linha-vazia" colSpan={colunas}>
        {texto}
      </td>
    </tr>
  );
}

function CardBomba({
  codigoBomba,
  nomeCombustivel,
  tema,
  precoLitro,
  litrosAtuais,
  valorAtual,
  status,
  onAlterarPrecoLitro,
  onFinalizarEdicaoPrecoLitro,
  onIniciarAbastecimento,
  onPararAbastecimento
}) {
  const classeStatus =
    status === "Abastecendo" ? "abastecendo" : status === "Concluido" ? "concluido" : "parada";

  return (
    <article className={`card-bomba card-bomba-${tema}`}>
      <div className="card-bomba-topo">
        <span className={`tag-bomba tag-bomba-${tema}`}>BOMBA {codigoBomba}</span>
        <span className={`card-bomba-icone card-bomba-icone-${tema}`}>
          <Droplets size={24} strokeWidth={2.2} />
        </span>
      </div>

      <h2 className={`card-bomba-titulo card-bomba-titulo-${tema}`}>{nomeCombustivel}</h2>

      <div className="card-bomba-conteudo">
        <div className={`bomba-preview bomba-preview-${tema}`}>
          <Fuel size={42} strokeWidth={2.2} />
          <span>{codigoBomba}</span>
        </div>

        <div className="bomba-campos">
          <div className="campo-bomba">
            <span>Preco por litro (R$)</span>
            <div className="campo-bomba-entrada">
              <input
                type="text"
                inputMode="decimal"
                value={precoLitro}
                onChange={(evento) => {
                  onAlterarPrecoLitro(evento.target.value);
                }}
                onBlur={onFinalizarEdicaoPrecoLitro}
              />
            </div>
          </div>
          <div className="campo-bomba">
            <span>Litros maximos</span>
            <div className="campo-bomba-entrada">
              <input
                type="text"
                inputMode="numeric"
                value="10"
                readOnly
              />
              <small>L</small>
            </div>
          </div>
        </div>
      </div>

      <div className={`painel-abastecimento-atual painel-abastecimento-atual-${tema}`}>
        <span className="painel-titulo">Abastecimento atual</span>
        <div className="painel-abastecimento-grid">
          <div className="painel-metrica">
            <span>Litros abastecidos</span>
            <strong>{formatarNumero(litrosAtuais, 2)} L</strong>
          </div>
          <div className="painel-metrica">
            <span>Valor total</span>
            <strong>{formatarMoeda(valorAtual)}</strong>
          </div>
        </div>
      </div>

      <div className="status-bomba-linha">
        <span>Status da bomba</span>
        <span className={`status-bomba-chip status-bomba-chip-${tema} ${classeStatus}`}>
          <Circle size={8} fill="currentColor" strokeWidth={0} />
          {status}
        </span>
      </div>

      <div className="acoes-bomba">
        <button
          type="button"
          className={`botao-bomba botao-parar botao-parar-${tema}`}
          onClick={onPararAbastecimento}
        >
          <Circle size={12} fill="currentColor" strokeWidth={0} />
          Parar Abastecimento
        </button>
        <button
          type="button"
          className={`botao-bomba botao-iniciar botao-iniciar-${tema}`}
          onClick={onIniciarAbastecimento}
        >
          <Play size={14} fill="currentColor" strokeWidth={0} />
          Iniciar Abastecimento
        </button>
      </div>
    </article>
  );
}

export default function App() {
  const [telaAtual, setTelaAtual] = useState("pdv");
  const [carregando, setCarregando] = useState(true);
  const [mensagemErro, setMensagemErro] = useState("");
  const [resumo, setResumo] = useState([]);
  const [tanques, setTanques] = useState([]);
  const [precos, setPrecos] = useState([]);
  const [abastecimentos, setAbastecimentos] = useState([]);
  const [configBombas, setConfigBombas] = useState({
    bomba_01: { precoLitro: "5,89", litrosMaximos: "10" },
    bomba_02: { precoLitro: "6,19", litrosMaximos: "10" },
    bomba_03: { precoLitro: "4,49", litrosMaximos: "10" }
  });
  const [estadoBombas, setEstadoBombas] = useState({
    bomba_01: { status: "Parada", litrosAtuais: 0, valorAtual: 0 },
    bomba_02: { status: "Parada", litrosAtuais: 0, valorAtual: 0 },
    bomba_03: { status: "Parada", litrosAtuais: 0, valorAtual: 0 }
  });
  const animacoesRef = useRef({});
  const configuracaoInicialAplicadaRef = useRef(false);

  const informacoesPosto = useMemo(() => resumo[0] ?? {}, [resumo]);

  const abastecimentosRecentes = useMemo(() => {
    return (abastecimentos ?? []).slice(0, 5).map((item, indice) => {
      return {
        id_abastecimento: item.id_abastecimento ?? 0,
        bomba: item.bomba ?? `Bomba ${String(indice + 1).padStart(2, "0")}`,
        tipo_combustivel: item.tipo_combustivel ?? "Gasolina Comum",
        litros: item.litros ?? 0,
        valor_total: item.valor_total ?? 0,
        frentista:
          item.frentista ?? nomesFrentistaPadrao[indice % nomesFrentistaPadrao.length],
        horario: item.horario ?? "--:--",
        status: item.status ?? "Finalizado"
      };
    });
  }, [abastecimentos]);

  const combustiveis = useMemo(() => {
    return (precos ?? []).map((item) => {
      return {
        id_preco: item.id_preco,
        tipo_combustivel: item.tipo_combustivel ?? "Combustivel",
        preco_litro: item.preco_litro ?? 0,
        classe: obterClasseCombustivel(item.tipo_combustivel)
      };
    });
  }, [precos]);

  const alertas = useMemo(() => {
    const alertaEstoque = (tanques ?? [])
      .filter((item) => Number(item.percentual_ocupacao || 0) < 30)
      .slice(0, 1)
      .map((item) => {
        return {
          id: `estoque-${item.id_tanque}`,
          tipo: "aviso",
          texto: `Estoque de ${item.tipo_combustivel} abaixo do minimo!`,
          acao: "Ver estoque"
        };
      });

    const alertaPreco = combustiveis.slice(0, 1).map((item) => {
      return {
        id: `preco-${item.id_preco}`,
        tipo: "info",
        texto: `Preco da ${item.tipo_combustivel} sera reajustado as 00:00 de amanha.`,
        acao: "Ver ajustes"
      };
    });

    return [...alertaEstoque, ...alertaPreco];
  }, [combustiveis, tanques]);

  const totalAbastecimentos = Number(
    informacoesPosto.total_abastecimentos_dia ?? abastecimentos.length
  );

  const ticketMedio =
    totalAbastecimentos > 0
      ? Number(informacoesPosto.faturamento_dia || 0) / totalAbastecimentos
      : 0;

  const precoGasolinaComumApi = useMemo(() => {
    return obterPrecoCombustivelPorNome(precos, "gasolina comum", 5.89);
  }, [precos]);

  const precoDieselS10Api = useMemo(() => {
    return obterPrecoCombustivelPorNome(precos, "diesel s10", 6.19);
  }, [precos]);

  const precoEtanolApi = useMemo(() => {
    return obterPrecoCombustivelPorNome(precos, "etanol", 4.49);
  }, [precos]);

  function obterPrecoLitroDaBomba(chaveBomba) {
    return converterNumeroEntrada(configBombas[chaveBomba]?.precoLitro, 0);
  }

  function obterLitrosMaximosDaBomba(chaveBomba) {
    void chaveBomba;
    return 10;
  }

  function cancelarAnimacaoBomba(chaveBomba) {
    const idAnimacao = animacoesRef.current[chaveBomba];
    if (idAnimacao) {
      cancelAnimationFrame(idAnimacao);
      delete animacoesRef.current[chaveBomba];
    }
  }

  function atualizarConfiguracaoBomba(chaveBomba, campo, valor) {
    setConfigBombas((estadoAnterior) => {
      return {
        ...estadoAnterior,
        [chaveBomba]: {
          ...estadoAnterior[chaveBomba],
          [campo]: valor
        }
      };
    });
  }

  function finalizarEdicaoPrecoLitro(chaveBomba) {
    const preco = Math.max(0, obterPrecoLitroDaBomba(chaveBomba));
    atualizarConfiguracaoBomba(chaveBomba, "precoLitro", formatarNumero(preco, 2));
  }

  function iniciarAbastecimento(chaveBomba) {
    const precoLitro = Math.max(0, obterPrecoLitroDaBomba(chaveBomba));
    const litrosMaximos = obterLitrosMaximosDaBomba(chaveBomba);

    if (litrosMaximos <= 0) {
      setMensagemErro("Informe um valor de litros maximos maior que zero.");
      return;
    }

    setMensagemErro("");
    cancelarAnimacaoBomba(chaveBomba);

    setEstadoBombas((estadoAnterior) => {
      return {
        ...estadoAnterior,
        [chaveBomba]: {
          status: "Abastecendo",
          litrosAtuais: 0,
          valorAtual: 0
        }
      };
    });

    const duracaoTotalSegundos = 5;
    const incrementoPorSegundo = litrosMaximos / duracaoTotalSegundos;
    let ultimoTimestamp = 0;
    let litrosAcumulados = 0;

    const animar = (timestamp) => {
      if (!ultimoTimestamp) {
        ultimoTimestamp = timestamp;
      }

      const deltaSegundos = (timestamp - ultimoTimestamp) / 1000;
      ultimoTimestamp = timestamp;

      litrosAcumulados = Math.min(
        litrosMaximos,
        litrosAcumulados + incrementoPorSegundo * deltaSegundos
      );
      const valorAtual = Number((litrosAcumulados * precoLitro).toFixed(2));
      const finalizou = litrosAcumulados >= litrosMaximos;

      setEstadoBombas((estadoAnterior) => {
        return {
          ...estadoAnterior,
          [chaveBomba]: {
            ...estadoAnterior[chaveBomba],
            status: finalizou ? "Concluido" : "Abastecendo",
            litrosAtuais: litrosAcumulados,
            valorAtual
          }
        };
      });

      if (finalizou) {
        delete animacoesRef.current[chaveBomba];
        return;
      }

      animacoesRef.current[chaveBomba] = requestAnimationFrame(animar);
    };

    animacoesRef.current[chaveBomba] = requestAnimationFrame(animar);
  }

  function pararAbastecimento(chaveBomba) {
    cancelarAnimacaoBomba(chaveBomba);
    setEstadoBombas((estadoAnterior) => {
      return {
        ...estadoAnterior,
        [chaveBomba]: {
          status: "Parada",
          litrosAtuais: estadoAnterior[chaveBomba].litrosAtuais,
          valorAtual: estadoAnterior[chaveBomba].valorAtual
        }
      };
    });
  }

  async function carregarDadosTela() {
    setCarregando(true);
    setMensagemErro("");

    const [respostaResumo, respostaTanques, respostaPrecos, respostaAbastecimentos] =
      await Promise.all([
        obterResumoPosto(),
        listarTanques(),
        listarPrecosCombustiveis(),
        listarAbastecimentosHoje()
      ]);

    const respostas = [
      respostaResumo,
      respostaTanques,
      respostaPrecos,
      respostaAbastecimentos
    ];

    const mensagensComErro = respostas
      .filter((resposta) => resposta.statusCode >= 400)
      .map((resposta) => resposta.mensagem)
      .filter(Boolean);

    if (mensagensComErro.length > 0) {
      setMensagemErro(mensagensComErro.join(" | "));
    }

    setResumo(respostaResumo.dados);
    setTanques(respostaTanques.dados);
    setPrecos(respostaPrecos.dados);
    setAbastecimentos(respostaAbastecimentos.dados);
    setCarregando(false);
  }

  useEffect(() => {
    carregarDadosTela();
  }, []);

  useEffect(() => {
    if (configuracaoInicialAplicadaRef.current || precos.length === 0) {
      return;
    }

    setConfigBombas((estadoAnterior) => {
      return {
        ...estadoAnterior,
        bomba_01: {
          ...estadoAnterior.bomba_01,
          precoLitro: formatarNumero(precoGasolinaComumApi, 2)
        },
        bomba_02: {
          ...estadoAnterior.bomba_02,
          precoLitro: formatarNumero(precoDieselS10Api, 2)
        },
        bomba_03: {
          ...estadoAnterior.bomba_03,
          precoLitro: formatarNumero(precoEtanolApi, 2)
        }
      };
    });

    configuracaoInicialAplicadaRef.current = true;
  }, [precos, precoGasolinaComumApi, precoDieselS10Api, precoEtanolApi]);

  useEffect(() => {
    return () => {
      Object.keys(animacoesRef.current).forEach((chaveBomba) => {
        cancelarAnimacaoBomba(chaveBomba);
      });
    };
  }, []);

  return (
    <div className="pagina">
      <header className="barra-superior">
        <div className="marca">
          <span className="marca-icone">
            <MapPin size={16} strokeWidth={2.2} />
          </span>
          <strong>Posto Exemplo</strong>
          <span className="marca-secao">PDV</span>
        </div>

        <div className="usuario-area">
          <button type="button" className="botao-usuario">
            <UserRound size={14} />
            <span>Frentista</span>
            <ChevronDown size={14} />
          </button>
          <button type="button" className="botao-icone">
            <Bell size={15} />
          </button>
        </div>
      </header>

      <section
        className={`painel-principal ${telaAtual === "abastecer_bomba" ? "painel-abastecer" : ""}`}
      >
        {telaAtual === "abastecer_bomba" ? (
          <div className="tela-abastecer">
            <header className="cabecalho-abastecer">
              <div className="cabecalho-abastecer-esquerda">
                <span className="cabecalho-abastecer-icone">
                  <Fuel size={24} strokeWidth={2.1} />
                </span>
                <div>
                  <h1>Abastecer Bomba</h1>
                  <p>Configure os valores e inicie o abastecimento da bomba desejada.</p>
                </div>
              </div>

              <button
                type="button"
                className="botao-voltar-pdv"
                onClick={() => {
                  setTelaAtual("pdv");
                }}
              >
                <ArrowLeft size={16} />
                Voltar para PDV
              </button>
            </header>

            <section className="conteudo-abastecer">
              <div className="grade-bombas">
                <CardBomba
                  codigoBomba="01"
                  nomeCombustivel="Gasolina Comum"
                  tema="vermelho"
                  precoLitro={configBombas.bomba_01.precoLitro}
                  litrosAtuais={estadoBombas.bomba_01.litrosAtuais}
                  valorAtual={estadoBombas.bomba_01.valorAtual}
                  status={estadoBombas.bomba_01.status}
                  onAlterarPrecoLitro={(valor) => {
                    atualizarConfiguracaoBomba("bomba_01", "precoLitro", valor);
                  }}
                  onFinalizarEdicaoPrecoLitro={() => {
                    finalizarEdicaoPrecoLitro("bomba_01");
                  }}
                  onIniciarAbastecimento={() => {
                    iniciarAbastecimento("bomba_01");
                  }}
                  onPararAbastecimento={() => {
                    pararAbastecimento("bomba_01");
                  }}
                />

                <CardBomba
                  codigoBomba="02"
                  nomeCombustivel="Diesel S10"
                  tema="azul"
                  precoLitro={configBombas.bomba_02.precoLitro}
                  litrosAtuais={estadoBombas.bomba_02.litrosAtuais}
                  valorAtual={estadoBombas.bomba_02.valorAtual}
                  status={estadoBombas.bomba_02.status}
                  onAlterarPrecoLitro={(valor) => {
                    atualizarConfiguracaoBomba("bomba_02", "precoLitro", valor);
                  }}
                  onFinalizarEdicaoPrecoLitro={() => {
                    finalizarEdicaoPrecoLitro("bomba_02");
                  }}
                  onIniciarAbastecimento={() => {
                    iniciarAbastecimento("bomba_02");
                  }}
                  onPararAbastecimento={() => {
                    pararAbastecimento("bomba_02");
                  }}
                />

                <CardBomba
                  codigoBomba="03"
                  nomeCombustivel="Etanol"
                  tema="verde"
                  precoLitro={configBombas.bomba_03.precoLitro}
                  litrosAtuais={estadoBombas.bomba_03.litrosAtuais}
                  valorAtual={estadoBombas.bomba_03.valorAtual}
                  status={estadoBombas.bomba_03.status}
                  onAlterarPrecoLitro={(valor) => {
                    atualizarConfiguracaoBomba("bomba_03", "precoLitro", valor);
                  }}
                  onFinalizarEdicaoPrecoLitro={() => {
                    finalizarEdicaoPrecoLitro("bomba_03");
                  }}
                  onIniciarAbastecimento={() => {
                    iniciarAbastecimento("bomba_03");
                  }}
                  onPararAbastecimento={() => {
                    pararAbastecimento("bomba_03");
                  }}
                />
              </div>
            </section>
          </div>
        ) : (
          <>
            <div className="conteudo-esquerdo">
              <div className="cabecalho-secao">
                <h1>PDV - {informacoesPosto.nome_posto || "Posto Exemplo"}</h1>
                <p>Selecione a opcao ao lado para iniciar um abastecimento.</p>
                {mensagemErro ? <small className="erro">{mensagemErro}</small> : null}
              </div>

              <section className="indicadores">
                <CardIndicador
                  tema="verde"
                  icone={<Fuel size={20} strokeWidth={2.1} />}
                  titulo="TOTAL HOJE"
                  valor={formatarMoeda(informacoesPosto.faturamento_dia)}
                  detalhe="Faturamento"
                />
                <CardIndicador
                  tema="azul"
                  icone={<Droplets size={20} strokeWidth={2.1} />}
                  titulo="LITROS VENDIDOS"
                  valor={formatarNumero(informacoesPosto.litros_vendidos_dia, 2)}
                  detalhe="Litros"
                />
                <CardIndicador
                  tema="amarelo"
                  icone={<Receipt size={20} strokeWidth={2.1} />}
                  titulo="ABASTECIMENTOS"
                  valor={formatarNumero(totalAbastecimentos)}
                  detalhe="Quantidade"
                />
                <CardIndicador
                  tema="roxo"
                  icone={<BarChart3 size={20} strokeWidth={2.1} />}
                  titulo="TICKET MEDIO"
                  valor={formatarMoeda(ticketMedio)}
                  detalhe="Valor medio"
                />
              </section>

              <section className="bloco quadro-tabela">
                <div className="titulo-bloco com-botao">
                  <h2>Abastecimentos recentes</h2>
                  <button type="button">Ver todos</button>
                </div>
                <div className="tabela-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Bomba</th>
                        <th>Combustivel</th>
                        <th>Litros</th>
                        <th>Valor Total</th>
                        <th>Frentista</th>
                        <th>Horario</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {abastecimentosRecentes.length === 0 ? (
                        <LinhaVazia colunas={8} texto="Nenhum abastecimento encontrado." />
                      ) : (
                        abastecimentosRecentes.map((item) => (
                          <tr key={item.id_abastecimento}>
                            <td>{item.id_abastecimento}</td>
                            <td>{item.bomba}</td>
                            <td>
                              <span
                                className={`chip-combustivel ${obterClasseCombustivel(item.tipo_combustivel)}`}
                              >
                                {item.tipo_combustivel}
                              </span>
                            </td>
                            <td>{formatarNumero(item.litros, 2)}</td>
                            <td>{formatarMoeda(item.valor_total)}</td>
                            <td>{item.frentista}</td>
                            <td>{item.horario}</td>
                            <td>
                              <span className="chip-status">{item.status}</span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="rodape-secao">
                <article className="bloco bloco-combustiveis">
                  <div className="titulo-bloco">
                    <h2>Combustiveis</h2>
                  </div>
                  <ul>
                    {combustiveis.length === 0 ? (
                      <li className="item-vazio">Sem combustiveis cadastrados.</li>
                    ) : (
                      combustiveis.map((item) => (
                        <li key={item.id_preco}>
                          <span className="nome-combustivel">
                            <i className={`ponto ${item.classe}`} />
                            {item.tipo_combustivel}
                          </span>
                          <strong>{formatarMoeda(item.preco_litro)}</strong>
                        </li>
                      ))
                    )}
                  </ul>
                </article>

                <article className="bloco bloco-alertas">
                  <div className="titulo-bloco">
                    <h2>Alertas</h2>
                  </div>
                  <div className="lista-alertas">
                    {alertas.length === 0 ? (
                      <div className="item-vazio">Nenhum alerta no momento.</div>
                    ) : (
                      alertas.map((item) => (
                        <div className="alerta-item" key={item.id}>
                          <span className={`icone-alerta ${item.tipo}`}>
                            {item.tipo === "aviso" ? (
                              <AlertTriangle size={14} />
                            ) : (
                              <Info size={14} />
                            )}
                          </span>
                          <p>{item.texto}</p>
                          <button type="button">{item.acao}</button>
                        </div>
                      ))
                    )}
                  </div>
                </article>
              </section>
            </div>

            <aside className="conteudo-direito">
              <section className="bloco lateral-acoes">
                <div className="titulo-bloco">
                  <h2>Acoes do Abastecimento</h2>
                </div>
                <div className="lista-acoes">
                  <AcaoCard
                    numero={1}
                    titulo="Abastecer Bomba"
                    descricao="Iniciar um novo abastecimento"
                    tema="verde"
                    icone={<Fuel size={21} />}
                    onClick={() => {
                      setTelaAtual("abastecer_bomba");
                    }}
                  />
                  <AcaoCard
                    numero={2}
                    titulo="Buscar Abastecimento"
                    descricao="Buscar abastecimento em andamento"
                    tema="azul"
                    icone={<Search size={21} />}
                  />
                  <AcaoCard
                    numero={3}
                    titulo="Finalizar Abastecimento"
                    descricao="Finalizar abastecimento em andamento"
                    tema="amarelo"
                    icone={<CheckCircle2 size={21} />}
                  />
                </div>
              </section>

              <section className="bloco lateral-andamento">
                <div className="titulo-bloco">
                  <h2>Abastecimento em andamento</h2>
                </div>
                <div className="estado-vazio">
                  <Fuel size={74} strokeWidth={1.6} />
                  <strong>Nenhum abastecimento em andamento</strong>
                  <span>
                    {carregando
                      ? "Carregando informacoes..."
                      : "Inicie um novo abastecimento para comecar."}
                  </span>
                </div>
              </section>
            </aside>
          </>
        )}
      </section>
    </div>
  );
}
