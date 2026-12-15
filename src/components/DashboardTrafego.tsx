import React, { useState, useEffect } from "react";

import {
  Plus,
  Trash2,
  Loader2,
  Search,
  LayoutGrid,
  DollarSign,
  Users,
  GripVertical,
  Globe,
  ExternalLink,
  Download,
  Activity, // <-- Novo ícone para o botão de verificar sites
  BellRing,
  CreditCard,
  Pencil,
  CheckCircle2,
} from "lucide-react";

import { TrafegoView } from "./TrafegoView";

// Função para evitar que a string "null" ou valores nulos apareçam na tela

const safeValue = (val: any) => {
  if (val === null || val === undefined) return "";

  if (typeof val === "string") {
    const normalized = val.trim().toLowerCase();
    if (normalized === "null" || normalized === "undefined") return "";
  }

  return val;
};

const sanitizeApiRow = (row: any) => {
  if (!row || typeof row !== "object") return row;

  return Object.fromEntries(
    Object.entries(row).map(([key, value]) => [key, safeValue(value)]),
  );
};

// Função global para exportar dados para CSV (abre no Excel)

const exportToCSV = (dados: any[], nomeArquivo: string) => {
  if (!dados || dados.length === 0) {
    alert("Não há dados para exportar.");

    return;
  }

  // Pega os cabeçalhos a partir das chaves do primeiro objeto

  const headers = Object.keys(dados[0]);

  // Monta as linhas do CSV

  const csvRows = [];

  csvRows.push(headers.join(";")); // Separador padrão pt-BR no Excel é ;

  for (const row of dados) {
    const values = headers.map((header) => {
      const valor =
        row[header] === null || row[header] === undefined
          ? ""
          : String(row[header]);

      const escaped = valor.replace(/"/g, '""');

      return `"${escaped}"`;
    });

    csvRows.push(values.join(";"));
  }

  const csvString = csvRows.join("\n");

  // \uFEFF força o UTF-8 no Excel para não quebrar acentos

  const blob = new Blob(["\uFEFF" + csvString], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.setAttribute("download", `${nomeArquivo}.csv`);

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);
};

// ==========================================

// 1. COMPONENTE PRINCIPAL (MENU DE CARDS)

// ==========================================

export const DashboardTrafego = () => {
  const [activeView, setActiveView] = useState<
    "menu" | "geral" | "sites" | "custos" | "leads"
  >("menu");

  if (activeView === "geral")
    return (
      <div className="animate-in fade-in duration-300">
        <button
          onClick={() => setActiveView("menu")}
          className="mb-4 cursor-pointer bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg text-indigo-600 font-bold transition-colors"
        >
          ← Voltar ao Menu
        </button>

        <TrafegoView />
      </div>
    );

  if (activeView === "sites")
    return (
      <div className="animate-in fade-in duration-300">
        <button
          onClick={() => setActiveView("menu")}
          className="mb-4 cursor-pointer bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg text-indigo-600 font-bold transition-colors"
        >
          ← Voltar ao Menu
        </button>

        <PlanilhaSitesView />
      </div>
    );

  if (activeView === "custos")
    return (
      <div className="animate-in fade-in duration-300">
        <button
          onClick={() => setActiveView("menu")}
          className="mb-4 cursor-pointer bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg text-indigo-600 font-bold transition-colors"
        >
          ← Voltar ao Menu
        </button>

        <PlanilhaMensalView
          tipo="custos"
          titulo="Controle Custo por Resultado"
        />
      </div>
    );

  if (activeView === "leads")
    return (
      <div className="animate-in fade-in duration-300">
        <button
          onClick={() => setActiveView("menu")}
          className="mb-4 cursor-pointer bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg text-indigo-600 font-bold transition-colors"
        >
          ← Voltar ao Menu
        </button>

        <PlanilhaMensalView tipo="leads" titulo="Controle de Leads" />
      </div>
    );

  return (
    <div className="p-6 animate-in fade-in duration-300">
      <h1 className="text-2xl font-extrabold mb-6 text-slate-800 dark:text-white">
        Menu de Tráfego
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Card 1 - Sites */}

        <div
          onClick={() => setActiveView("sites")}
          className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 cursor-pointer hover:border-blue-500 hover:shadow-md transition-all group transform hover:-translate-y-1"
        >
          <Globe className="w-8 h-8 text-blue-500 mb-4 group-hover:scale-110 transition-transform" />

          <h2 className="text-lg font-bold text-slate-800">
            Controle de Sites
          </h2>
        </div>

        {/* Card 2 */}

        <div
          onClick={() => setActiveView("geral")}
          className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 cursor-pointer hover:border-indigo-500 hover:shadow-md transition-all group transform hover:-translate-y-1"
        >
          <LayoutGrid className="w-8 h-8 text-indigo-500 mb-4 group-hover:scale-110 transition-transform" />

          <h2 className="text-lg font-bold text-slate-800">
            Controle Geral de Verbas
          </h2>
        </div>

        {/* Card 3 */}

        <div
          onClick={() => setActiveView("custos")}
          className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 cursor-pointer hover:border-emerald-500 hover:shadow-md transition-all group transform hover:-translate-y-1"
        >
          <DollarSign className="w-8 h-8 text-emerald-500 mb-4 group-hover:scale-110 transition-transform" />

          <h2 className="text-lg font-bold text-slate-800">
            Custo por Resultado
          </h2>
        </div>

        {/* Card 4 */}

        <div
          onClick={() => setActiveView("leads")}
          className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 cursor-pointer hover:border-amber-500 hover:shadow-md transition-all group transform hover:-translate-y-1"
        >
          <Users className="w-8 h-8 text-amber-500 mb-4 group-hover:scale-110 transition-transform" />

          <h2 className="text-lg font-bold text-slate-800">
            Controle de Leads
          </h2>
        </div>
      </div>
    </div>
  );
};

// ==========================================

// 2. COMPONENTE DA PLANILHA DE SITES

// ==========================================

const PlanilhaSitesView = () => {
  const [dados, setDados] = useState<any[]>([]);

  const [loading, setLoading] = useState(false);

  const [checkingSites, setCheckingSites] = useState(false); // <-- Estado para o loading de verificação

  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const [filtroStatus, setFiltroStatus] = useState("");

  const [filtroCampanha, setFiltroCampanha] = useState("");

  const [mesAno, setMesAno] = useState(() => {
    const hoje = new Date();

    return `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(
      2,

      "0",
    )}`;
  });

  const [filtroEmpresa, setFiltroEmpresa] = useState("");

  const [filtroLink, setFiltroLink] = useState("");

  const API_URL = `https://sothink.com.br/app/api/api_sites?`;

  const diasDoMes = Array.from({ length: 31 }, (_, i) => i + 1);

  // <-- ATUALIZADO: Adicionada validação do status no drag and drop

  const isFiltered = filtroEmpresa.trim() !== "" || filtroLink.trim() !== "";

  const fetchDados = async () => {
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}action=read&mes_ano=${mesAno}`);

      const data = await res.json();

      setDados(Array.isArray(data) ? data.map(sanitizeApiRow) : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDados();

    setFiltroEmpresa("");

    setFiltroLink("");
  }, [mesAno]);

  const empresasUnicas = Array.from(
    new Set(dados.map((d) => d.empresa).filter((e) => e && e.trim() !== "")),
  ).sort();

  const handleAddRow = async () => {
    const formData = new FormData();

    formData.append("action", "create");

    formData.append("mes_ano", mesAno);

    await fetch(API_URL, { method: "POST", body: formData });

    fetchDados();
  };

  const handleChange = (id: string, field: string, value: string) => {
    setDados((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  };

  const handleBlur = async (item: any) => {
    const formData = new FormData();

    formData.append("action", "update");

    Object.entries(item).forEach(([key, val]) =>
      formData.append(key, val as string),
    );

    await fetch(API_URL, { method: "POST", body: formData });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Remover esta linha?")) return;

    const formData = new FormData();

    formData.append("action", "delete");

    formData.append("id", id);

    await fetch(API_URL, { method: "POST", body: formData });

    setDados((prev) => prev.filter((item) => item.id !== id));
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);

    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (
    e: React.DragEvent,

    targetIndex: number,

    listaFiltrada: any[],
  ) => {
    e.preventDefault();

    if (draggedIndex === null || draggedIndex === targetIndex) return;

    const novaLista = [...listaFiltrada];

    const itemMovido = novaLista[draggedIndex];

    novaLista.splice(draggedIndex, 1);

    novaLista.splice(targetIndex, 0, itemMovido);

    const idsOrdenados = novaLista.map((item) => item.id);

    setDados(novaLista);

    setDraggedIndex(null);

    const formData = new FormData();

    formData.append("action", "update_order");

    formData.append("ids", JSON.stringify(idsOrdenados));

    await fetch(API_URL, { method: "POST", body: formData });
  };

  // ==========================================

  // FUNÇÃO DE VERIFICAÇÃO AUTOMÁTICA (VIA API PHP)

  // ==========================================

  const handleVerificarHoje = async () => {
    const dataAtual = new Date();

    const mesAtualStr = `${dataAtual.getFullYear()}-${String(
      dataAtual.getMonth() + 1,
    ).padStart(2, "0")}`;

    if (mesAno !== mesAtualStr) {
      alert(
        "Por favor, selecione o mês atual para poder fazer a verificação de hoje.",
      );

      return;
    }

    const diaHoje = dataAtual.getDate();

    const confirmacao = window.confirm(
      `Isso fará um teste em todos os sites e preencherá automaticamente o dia ${diaHoje}. Deseja iniciar?`,
    );

    if (!confirmacao) return;

    setCheckingSites(true);

    const novosDados = [...dados];

    for (let i = 0; i < novosDados.length; i++) {
      const c = novosDados[i];

      let link = c.link?.trim();

      if (!link) continue;

      try {
        // Chama a própria API em PHP para checar o status real do HTTP

        const res = await fetch(
          `${API_URL}action=check_site&url=${encodeURIComponent(link)}`,
        );

        const result = await res.json();

        // Se o PHP retornar status OK (ex: HTTP 200), grava OK. Se der 403, 404, etc., grava X.

        novosDados[i][`d${diaHoje}`] = result.status === "OK" ? "OK" : "X";
      } catch (error) {
        console.warn(`Erro ao verificar o site ${link}:`, error);

        novosDados[i][`d${diaHoje}`] = "X";
      }

      // Salva a alteração no banco de dados

      try {
        const formData = new FormData();

        formData.append("action", "update");

        Object.entries(novosDados[i]).forEach(([key, val]) =>
          formData.append(key, val as string),
        );

        await fetch(API_URL, { method: "POST", body: formData });
      } catch (e) {
        console.error("Erro ao salvar no banco de dados.", e);
      }

      setDados([...novosDados]);

      await new Promise((resolve) => setTimeout(resolve, 300));
    }

    setCheckingSites(false);

    alert("Verificação de sites concluída com sucesso!");
  };

  const lista = dados.filter((d) => {
    const matchEmpresa = filtroEmpresa === "" || d.empresa === filtroEmpresa;

    const matchLink =
      filtroLink === "" ||
      (d.link && d.link.toLowerCase().includes(filtroLink.toLowerCase()));

    return matchEmpresa && matchLink;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Controle de Sites
          </h1>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Valide o status diariamente. Salva ao alterar.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
          <div className="relative w-full sm:w-48">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              placeholder="Buscar link..."
              value={filtroLink}
              onChange={(e) => setFiltroLink(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-black bg-white border border-slate-300 rounded-lg outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm"
            />
          </div>

          <select
            value={filtroEmpresa}
            onChange={(e) => setFiltroEmpresa(e.target.value)}
            className="cursor-pointer w-full sm:w-48 px-3 py-2 text-black bg-white border border-slate-300 rounded-lg outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm"
          >
            <option value="">Todas as Empresas</option>

            {empresasUnicas.map((emp, index) => (
              <option key={index} value={emp}>
                {emp}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-sm font-bold text-slate-700 dark:text-white hidden sm:block">
              Mês:
            </span>

            <input
              type="month"
              value={mesAno}
              onChange={(e) => setMesAno(e.target.value)}
              className="cursor-pointer w-full sm:w-auto px-3 py-2 text-black bg-white border border-slate-300 rounded-lg outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium text-sm"
            />
          </div>

          <button
            onClick={() => exportToCSV(lista, `sites_monitorados_${mesAno}`)}
            className="cursor-pointer w-full sm:w-auto bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm transition-all text-sm px-3 py-2 rounded-lg flex items-center justify-center gap-2 font-bold"
            title="Baixar Tabela em Excel (CSV)"
          >
            <Download className="w-4 h-4" /> CSV
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-10">
          <Loader2 className="w-8 h-8 animate-spin mx-auto text-blue-500" />
        </div>
      ) : (
        <div className="bg-slate-50 dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden mb-8">
          <div className="bg-slate-100 dark:bg-slate-800 px-4 py-3 flex justify-between items-center border-b border-slate-200 dark:border-slate-700">
            <h2 className="font-bold text-slate-800 dark:text-slate-100">
              Sites Monitorados
            </h2>

            <div className="flex gap-2">
              {/* NOVO BOTÃO DE VERIFICAÇÃO */}

              <button
                onClick={handleVerificarHoje}
                disabled={checkingSites}
                className="cursor-pointer bg-purple-600 text-white hover:bg-purple-700 disabled:opacity-50 shadow-sm hover:shadow transition-all text-xs px-3 py-1.5 rounded-lg flex items-center gap-1 font-semibold"
                title="Checar todos os sites no dia de hoje"
              >
                {checkingSites ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Activity className="w-4 h-4" />
                )}

                {checkingSites ? "Verificando..." : "Verificar Hoje"}
              </button>

              <button
                onClick={handleAddRow}
                className="cursor-pointer bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow transition-all text-xs px-3 py-1.5 rounded-lg flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Nova Linha
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left whitespace-nowrap">
              <thead className="bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300 uppercase font-bold text-[10px]">
                <tr>
                  <th className="px-2 py-3 w-10 text-center"></th>

                  <th className="px-3 py-3 w-40 min-w-[150px]">Empresa</th>

                  <th className="px-3 py-3 w-48 min-w-[200px]">Link do Site</th>

                  {diasDoMes.map((dia) => (
                    <th key={dia} className="px-1 py-3 w-12 text-center">
                      {dia}
                    </th>
                  ))}

                  <th className="px-3 py-3 text-center">Ações</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-800 dark:text-slate-200">
                {lista.length === 0 ? (
                  <tr>
                    <td
                      colSpan={35}
                      className="text-center py-8 text-slate-400"
                    >
                      Nenhum site encontrado com estes filtros.
                    </td>
                  </tr>
                ) : (
                  lista.map((c, index) => (
                    <tr
                      key={c.id}
                      className={`bg-slate-50/70 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors ${
                        draggedIndex === index
                          ? "opacity-50 bg-slate-200 dark:bg-slate-800"
                          : ""
                      }`}
                      draggable={!isFiltered}
                      onDragStart={(e) =>
                        !isFiltered && handleDragStart(e, index)
                      }
                      onDragOver={(e) => !isFiltered && handleDragOver(e)}
                      onDrop={(e) => !isFiltered && handleDrop(e, index, lista)}
                    >
                      <td className="p-1 text-center text-slate-400">
                        {!isFiltered ? (
                          <div
                            className="cursor-grab hover:text-blue-600 flex justify-center w-full transition-colors"
                            title="Arraste para reordenar"
                          >
                            <GripVertical className="w-4 h-4" />
                          </div>
                        ) : (
                          <span
                            className="text-[10px] text-slate-300"
                            title="Remova os filtros para ordenar"
                          >
                            -
                          </span>
                        )}
                      </td>

                      <td className="p-1">
                        <input
                          type="text"
                          value={safeValue(c.empresa)}
                          onChange={(e) =>
                            handleChange(c.id, "empresa", e.target.value)
                          }
                          onBlur={() => handleBlur(c)}
                          className="w-full px-2 py-1.5 bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 focus:bg-white dark:focus:bg-slate-950 border-transparent focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded outline-none font-bold transition-all text-slate-800 dark:text-slate-100"
                          placeholder="Empresa"
                        />
                      </td>

                      <td className="p-1">
                        <div className="flex items-center gap-1">
                          <input
                            type="text"
                            value={safeValue(c.link)}
                            onChange={(e) =>
                              handleChange(c.id, "link", e.target.value)
                            }
                            onBlur={() => handleBlur(c)}
                            className="w-full px-2 py-1.5 bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 focus:bg-white dark:focus:bg-slate-950 border-transparent focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded outline-none transition-all text-slate-600 dark:text-slate-300"
                            placeholder="https://..."
                          />

                          {c.link && c.link.trim() !== "" && (
                            <a
                              href={
                                c.link.startsWith("http")
                                  ? c.link
                                  : `https://${c.link}`
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors flex-shrink-0"
                              title="Abrir em nova aba"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </td>

                      {diasDoMes.map((dia) => {
                        const valor = safeValue(c[`d${dia}`]);

                        const colorClass =
                          valor === "OK"
                            ? "text-emerald-700 bg-emerald-100 font-bold"
                            : valor === "X" || valor === "x"
                              ? "text-rose-700 bg-rose-100 font-bold"
                              : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800";

                        return (
                          <td
                            key={dia}
                            className="p-1 border-l border-slate-200 dark:border-slate-800"
                          >
                            <div className="flex items-center justify-center">
                              <select
                                value={valor}
                                onChange={(e) =>
                                  handleChange(c.id, `d${dia}`, e.target.value)
                                }
                                onBlur={() => handleBlur(c)}
                                style={{ textAlignLast: "center" }}
                                className={`w-10 h-7 text-center cursor-pointer rounded outline-none appearance-none transition-colors ${colorClass}`}
                                title="Selecione o status"
                              >
                                <option value="">-</option>

                                <option value="OK">OK</option>

                                <option value="X">X</option>
                              </select>
                            </div>
                          </td>
                        );
                      })}

                      <td className="p-1 text-center">
                        <button
                          onClick={() => handleDelete(c.id)}
                          className="text-slate-400 p-1.5 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-slate-800 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ControleAssinaturasSites />
    </div>
  );
};

// ==========================================

// 2.1 CONTROLE DE ASSINATURAS

// ==========================================

const ASSINATURAS_API = "https://sothink.com.br/app/api/assinaturas.php";

type AssinaturaStatusManual = "ATIVA" | "PAGA" | "PAUSADA" | "CANCELADA";

interface ControleAssinatura {
  id: string | number;
  cliente_id?: string;
  empresa?: string;
  servico?: string;
  periodicidade?: string;
  data_inicio?: string;
  data_vencimento?: string;
  valor?: string | number;
  status?: AssinaturaStatusManual | string;
  observacoes?: string;
  notificar?: boolean | number | string;
  dias_aviso?: number | string;
  data_criacao?: string;
  data_atualizacao?: string;
}

const PERIODICIDADES_ASSINATURA = [
  { value: "MENSAL", label: "Mensal", meses: 1 },
  { value: "BIMESTRAL", label: "Bimestral", meses: 2 },
  { value: "TRIMESTRAL", label: "Trimestral", meses: 3 },
  { value: "SEMESTRAL", label: "Semestral", meses: 6 },
  { value: "ANUAL", label: "Anual", meses: 12 },
  { value: "PERSONALIZADO", label: "Personalizado", meses: 0 },
] as const;

const formatDateBR = (value?: string) => {
  const raw = String(value || "").slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return "-";
  const [year, month, day] = raw.split("-");
  return `${day}/${month}/${year}`;
};

const formatMoneyBR = (value: any) => {
  if (value === null || value === undefined || value === "") return "-";

  if (typeof value === "number") {
    return Number.isFinite(value)
      ? value.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })
      : "-";
  }

  let raw = String(value)
    .trim()
    .replace(/R\$/gi, "")
    .replace(/\s+/g, "");

  if (!raw) return "-";

  if (raw.includes(",") && raw.includes(".")) {
    if (raw.lastIndexOf(",") > raw.lastIndexOf(".")) {
      raw = raw.replace(/\./g, "").replace(",", ".");
    } else {
      raw = raw.replace(/,/g, "");
    }
  } else if (raw.includes(",")) {
    raw = raw.replace(",", ".");
  }

  const number = Number(raw);
  if (!Number.isFinite(number)) return String(value);

  return number.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
};

const todayInput = () => {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

const calcularVencimento = (inicio: string, periodicidade: string) => {
  if (!inicio || periodicidade === "PERSONALIZADO") return "";

  const option = PERIODICIDADES_ASSINATURA.find(
    (item) => item.value === periodicidade,
  );
  if (!option || option.meses <= 0) return "";

  const date = new Date(`${inicio}T12:00:00`);
  if (Number.isNaN(date.getTime())) return "";

  date.setMonth(date.getMonth() + option.meses);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
    2,
    "0",
  )}-${String(date.getDate()).padStart(2, "0")}`;
};

const assinaturaAtiva = (value: any) =>
  value === true || value === 1 || value === "1" || value === "true";

const getSituacaoAssinatura = (item: ControleAssinatura) => {
  const manual = String(item.status || "ATIVA").toUpperCase();

  if (manual === "PAGA") {
    return { label: "PAGA", className: "bg-emerald-100 text-emerald-700" };
  }

  if (manual === "CANCELADA") {
    return { label: "CANCELADA", className: "bg-slate-200 text-slate-600" };
  }
  if (manual === "PAUSADA") {
    return { label: "PAUSADA", className: "bg-amber-100 text-amber-700" };
  }

  const vencimento = String(item.data_vencimento || "").slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(vencimento)) {
    return { label: "SEM VENCIMENTO", className: "bg-slate-100 text-slate-500" };
  }

  const hoje = new Date(`${todayInput()}T12:00:00`);
  const data = new Date(`${vencimento}T12:00:00`);
  const diff = Math.round((data.getTime() - hoje.getTime()) / 86400000);
  const diasAviso = Math.max(0, Number(item.dias_aviso ?? 7) || 7);

  if (diff < 0) {
    return {
      label: `VENCIDA HÁ ${Math.abs(diff)} DIA${Math.abs(diff) === 1 ? "" : "S"}`,
      className: "bg-rose-100 text-rose-700",
    };
  }
  if (diff === 0) {
    return { label: "VENCE HOJE", className: "bg-rose-100 text-rose-700" };
  }
  if (diff <= diasAviso) {
    return {
      label: `VENCE EM ${diff} DIA${diff === 1 ? "" : "S"}`,
      className: "bg-amber-100 text-amber-700",
    };
  }

  return { label: "ATIVA", className: "bg-emerald-100 text-emerald-700" };
};

const emptyAssinaturaForm = () => {
  const inicio = todayInput();
  return {
    cliente_id: "",
    empresa: "",
    servico: "",
    periodicidade: "MENSAL",
    data_inicio: inicio,
    data_vencimento: calcularVencimento(inicio, "MENSAL"),
    valor: "",
    status: "ATIVA" as AssinaturaStatusManual,
    observacoes: "",
    notificar: true,
    dias_aviso: "7",
  };
};

const ControleAssinaturasSites = () => {
  const [assinaturas, setAssinaturas] = useState<ControleAssinatura[]>([]);
  const [clientesAssinatura, setClientesAssinatura] = useState<any[]>([]);
  const [loadingAssinaturas, setLoadingAssinaturas] = useState(false);
  const [savingAssinatura, setSavingAssinatura] = useState(false);
  const [editingAssinaturaId, setEditingAssinaturaId] = useState<string | null>(
    null,
  );
  const [filtroAssinatura, setFiltroAssinatura] = useState("");
  const [filtroSituacaoAssinatura, setFiltroSituacaoAssinatura] = useState("");
  const [formAssinatura, setFormAssinatura] = useState(emptyAssinaturaForm());

  const fetchAssinaturas = async () => {
    setLoadingAssinaturas(true);
    try {
      const [resAssinaturas, resClientes] = await Promise.all([
        fetch(`${ASSINATURAS_API}?action=list`, { cache: "no-store" }),
        fetch("https://sothink.com.br/app/api/listar?tabela=clientes", {
          cache: "no-store",
        }),
      ]);

      const [dataAssinaturas, dataClientes] = await Promise.all([
        resAssinaturas.json(),
        resClientes.json(),
      ]);

      if (!resAssinaturas.ok || dataAssinaturas?.sucesso === false) {
        throw new Error(
          dataAssinaturas?.erro || "Não foi possível carregar as assinaturas.",
        );
      }

      setAssinaturas(
        Array.isArray(dataAssinaturas?.dados) ? dataAssinaturas.dados : [],
      );
      setClientesAssinatura(Array.isArray(dataClientes) ? dataClientes : []);
    } catch (error) {
      console.error("Erro ao carregar assinaturas:", error);
      setAssinaturas([]);
    } finally {
      setLoadingAssinaturas(false);
    }
  };

  useEffect(() => {
    fetchAssinaturas();
  }, []);

  const resetAssinaturaForm = () => {
    setEditingAssinaturaId(null);
    setFormAssinatura(emptyAssinaturaForm());
  };

  const handleAssinaturaField = (field: string, value: any) => {
    setFormAssinatura((prev) => {
      const next = { ...prev, [field]: value };

      if (field === "cliente_id") {
        const cliente = clientesAssinatura.find(
          (item) => String(item.id) === String(value),
        );
        if (cliente) {
          next.empresa =
            cliente.nome_fantasia || cliente.razao_social || next.empresa;
        }
      }

      if (field === "data_inicio" || field === "periodicidade") {
        const inicio = field === "data_inicio" ? value : next.data_inicio;
        const periodo =
          field === "periodicidade" ? value : next.periodicidade;
        const vencimento = calcularVencimento(inicio, periodo);
        if (vencimento) next.data_vencimento = vencimento;
      }

      return next;
    });
  };

  const salvarAssinatura = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!formAssinatura.empresa.trim()) {
      alert("Informe a empresa / cliente.");
      return;
    }
    if (!formAssinatura.servico.trim()) {
      alert("Informe a assinatura / serviço.");
      return;
    }
    if (!formAssinatura.data_vencimento) {
      alert("Informe a data de vencimento.");
      return;
    }

    setSavingAssinatura(true);
    try {
      const form = new FormData();
      form.append("action", editingAssinaturaId ? "update" : "create");
      if (editingAssinaturaId) form.append("id", editingAssinaturaId);

      Object.entries(formAssinatura).forEach(([key, value]) => {
        form.append(
          key,
          typeof value === "boolean" ? (value ? "1" : "0") : String(value ?? ""),
        );
      });

      const response = await fetch(ASSINATURAS_API, {
        method: "POST",
        body: form,
      });
      const data = await response.json();

      if (!response.ok || data?.sucesso === false) {
        throw new Error(data?.erro || "Não foi possível salvar a assinatura.");
      }

      resetAssinaturaForm();
      await fetchAssinaturas();
    } catch (error: any) {
      alert(error?.message || "Erro ao salvar a assinatura.");
    } finally {
      setSavingAssinatura(false);
    }
  };

  const editarAssinatura = (item: ControleAssinatura) => {
    setEditingAssinaturaId(String(item.id));
    setFormAssinatura({
      cliente_id: String(item.cliente_id || ""),
      empresa: String(item.empresa || ""),
      servico: String(item.servico || ""),
      periodicidade: String(item.periodicidade || "MENSAL"),
      data_inicio: String(item.data_inicio || "").slice(0, 10),
      data_vencimento: String(item.data_vencimento || "").slice(0, 10),
      valor: String(item.valor ?? ""),
      status: String(item.status || "ATIVA") as AssinaturaStatusManual,
      observacoes: String(item.observacoes || ""),
      notificar: assinaturaAtiva(item.notificar),
      dias_aviso: String(item.dias_aviso ?? 7),
    });

    window.setTimeout(() => {
      document
        .getElementById("form-controle-assinaturas")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  const excluirAssinatura = async (item: ControleAssinatura) => {
    if (!window.confirm(`Excluir a assinatura ${item.servico || ""}?`)) return;

    const form = new FormData();
    form.append("action", "delete");
    form.append("id", String(item.id));

    const response = await fetch(ASSINATURAS_API, {
      method: "POST",
      body: form,
    });
    const data = await response.json();

    if (!response.ok || data?.sucesso === false) {
      alert(data?.erro || "Não foi possível excluir.");
      return;
    }

    if (editingAssinaturaId === String(item.id)) resetAssinaturaForm();
    await fetchAssinaturas();
  };

  const marcarAssinaturaPaga = async (item: ControleAssinatura) => {
    if (
      !window.confirm(
        `Marcar ${item.servico || "esta assinatura"} como paga? A data de vencimento NÃO será alterada.`,
      )
    ) {
      return;
    }

    const form = new FormData();
    form.append("action", "pay");
    form.append("id", String(item.id));

    const response = await fetch(ASSINATURAS_API, {
      method: "POST",
      body: form,
    });
    const data = await response.json();

    if (!response.ok || data?.sucesso === false) {
      alert(data?.erro || "Não foi possível marcar como paga.");
      return;
    }

    await fetchAssinaturas();
  };

  const assinaturasFiltradas = assinaturas.filter((item) => {
    const busca = filtroAssinatura.trim().toLowerCase();
    const situacao = getSituacaoAssinatura(item).label;

    const bateBusca =
      !busca ||
      String(item.empresa || "").toLowerCase().includes(busca) ||
      String(item.servico || "").toLowerCase().includes(busca);

    const bateSituacao =
      !filtroSituacaoAssinatura ||
      (filtroSituacaoAssinatura === "VENCIDA" && situacao.startsWith("VENCIDA")) ||
      (filtroSituacaoAssinatura === "VENCENDO" &&
        (situacao.startsWith("VENCE EM") || situacao === "VENCE HOJE")) ||
      (filtroSituacaoAssinatura === "ATIVA" && situacao === "ATIVA") ||
      situacao === filtroSituacaoAssinatura;

    return bateBusca && bateSituacao;
  });

  const totalVencidas = assinaturas.filter((item) =>
    getSituacaoAssinatura(item).label.startsWith("VENCIDA"),
  ).length;
  const totalVencendo = assinaturas.filter((item) => {
    const label = getSituacaoAssinatura(item).label;
    return label.startsWith("VENCE EM") || label === "VENCE HOJE";
  }).length;
  const totalAtivas = assinaturas.filter(
    (item) => getSituacaoAssinatura(item).label === "ATIVA",
  ).length;
  const totalPagas = assinaturas.filter(
    (item) => getSituacaoAssinatura(item).label === "PAGA",
  ).length;

  return (
    <div className="space-y-4 border-t border-slate-200 dark:border-slate-800 pt-6">
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-indigo-500" />
            Controle de Assinaturas
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Hospedagens, domínios, licenças, softwares e outros serviços recorrentes.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full xl:w-auto">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-center">
            <div className="text-[9px] uppercase font-black text-emerald-600">Ativas</div>
            <div className="text-lg font-black text-emerald-700">{totalAtivas}</div>
          </div>
          <div className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-center">
            <div className="text-[9px] uppercase font-black text-blue-600">Pagas</div>
            <div className="text-lg font-black text-blue-700">{totalPagas}</div>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-center">
            <div className="text-[9px] uppercase font-black text-amber-600">Vencendo</div>
            <div className="text-lg font-black text-amber-700">{totalVencendo}</div>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-center">
            <div className="text-[9px] uppercase font-black text-rose-600">Vencidas</div>
            <div className="text-lg font-black text-rose-700">{totalVencidas}</div>
          </div>
        </div>
      </div>

      <form
        id="form-controle-assinaturas"
        onSubmit={salvarAssinatura}
        className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-4"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
            {editingAssinaturaId ? "Editar assinatura" : "Nova assinatura"}
          </div>
          {editingAssinaturaId && (
            <button
              type="button"
              onClick={resetAssinaturaForm}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white"
            >
              Cancelar edição
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
          <label className="space-y-1">
            <span className="text-[10px] uppercase font-black text-slate-500">Cliente</span>
            <select
              value={formAssinatura.cliente_id}
              onChange={(e) => handleAssinaturaField("cliente_id", e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="">Selecionar cliente...</option>
              {clientesAssinatura.map((cliente) => (
                <option key={cliente.id} value={cliente.id}>
                  {cliente.nome_fantasia || cliente.razao_social || cliente.id}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1">
            <span className="text-[10px] uppercase font-black text-slate-500">Empresa *</span>
            <input
              value={formAssinatura.empresa}
              onChange={(e) => handleAssinaturaField("empresa", e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              placeholder="Empresa / cliente"
            />
          </label>

          <label className="space-y-1">
            <span className="text-[10px] uppercase font-black text-slate-500">Assinatura / Serviço *</span>
            <input
              value={formAssinatura.servico}
              onChange={(e) => handleAssinaturaField("servico", e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              placeholder="Ex.: Hospedagem, domínio, Adobe..."
            />
          </label>

          <label className="space-y-1">
            <span className="text-[10px] uppercase font-black text-slate-500">Periodicidade</span>
            <select
              value={formAssinatura.periodicidade}
              onChange={(e) => handleAssinaturaField("periodicidade", e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              {PERIODICIDADES_ASSINATURA.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1">
            <span className="text-[10px] uppercase font-black text-slate-500">Início</span>
            <input
              type="date"
              value={formAssinatura.data_inicio}
              onChange={(e) => handleAssinaturaField("data_inicio", e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </label>

          <label className="space-y-1">
            <span className="text-[10px] uppercase font-black text-slate-500">Vencimento *</span>
            <input
              type="date"
              value={formAssinatura.data_vencimento}
              onChange={(e) => handleAssinaturaField("data_vencimento", e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </label>

          <label className="space-y-1">
            <span className="text-[10px] uppercase font-black text-slate-500">Valor</span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={formAssinatura.valor}
              onChange={(e) => handleAssinaturaField("valor", e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              placeholder="0,00"
            />
          </label>

          <label className="space-y-1">
            <span className="text-[10px] uppercase font-black text-slate-500">Status</span>
            <select
              value={formAssinatura.status}
              onChange={(e) => handleAssinaturaField("status", e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="ATIVA">Ativa</option>
              <option value="PAGA">Paga</option>
              <option value="PAUSADA">Pausada</option>
              <option value="CANCELADA">Cancelada</option>
            </select>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-3">
          <label className="space-y-1">
            <span className="text-[10px] uppercase font-black text-slate-500">Avisar antes</span>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="0"
                max="365"
                value={formAssinatura.dias_aviso}
                onChange={(e) => handleAssinaturaField("dias_aviso", e.target.value)}
                className="w-20 px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
              <span className="text-xs text-slate-500">dias</span>
            </div>
          </label>

          <label className="space-y-1">
            <span className="text-[10px] uppercase font-black text-slate-500">Observações</span>
            <input
              value={formAssinatura.observacoes}
              onChange={(e) => handleAssinaturaField("observacoes", e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              placeholder="Conta, fornecedor, responsável, detalhes..."
            />
          </label>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formAssinatura.notificar}
              onChange={(e) => handleAssinaturaField("notificar", e.target.checked)}
              className="w-4 h-4 accent-indigo-600"
            />
            <span className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
              <BellRing className="w-4 h-4 text-indigo-500" />
              Notificar todos os colaboradores sobre vencimento
            </span>
          </label>

          <button
            type="submit"
            disabled={savingAssinatura}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-extrabold flex items-center justify-center gap-2"
          >
            {savingAssinatura ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
            {editingAssinaturaId ? "Salvar alterações" : "Cadastrar assinatura"}
          </button>
        </div>
      </form>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="font-extrabold text-slate-800 dark:text-slate-100">
            Assinaturas cadastradas ({assinaturasFiltradas.length})
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              value={filtroAssinatura}
              onChange={(e) => setFiltroAssinatura(e.target.value)}
              placeholder="Buscar empresa ou serviço..."
              className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <select
              value={filtroSituacaoAssinatura}
              onChange={(e) => setFiltroSituacaoAssinatura(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="">Todas as situações</option>
              <option value="ATIVA">Ativas</option>
              <option value="PAGA">Pagas</option>
              <option value="VENCENDO">Vencendo</option>
              <option value="VENCIDA">Vencidas</option>
              <option value="PAUSADA">Pausadas</option>
              <option value="CANCELADA">Canceladas</option>
            </select>
          </div>
        </div>

        {loadingAssinaturas ? (
          <div className="py-12 flex items-center justify-center">
            <Loader2 className="w-7 h-7 animate-spin text-indigo-500" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-xs">
              <thead className="bg-slate-100 dark:bg-slate-800 text-[10px] uppercase text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="px-3 py-3 text-left">Empresa</th>
                  <th className="px-3 py-3 text-left">Assinatura / Serviço</th>
                  <th className="px-3 py-3 text-left">Período</th>
                  <th className="px-3 py-3 text-center">Início</th>
                  <th className="px-3 py-3 text-center">Vencimento</th>
                  <th className="px-3 py-3 text-right">Valor</th>
                  <th className="px-3 py-3 text-center">Aviso</th>
                  <th className="px-3 py-3 text-center">Situação</th>
                  <th className="px-3 py-3 text-center">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {assinaturasFiltradas.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="py-10 text-center text-slate-400">
                      Nenhuma assinatura cadastrada.
                    </td>
                  </tr>
                ) : (
                  assinaturasFiltradas.map((item) => {
                    const situacao = getSituacaoAssinatura(item);
                    return (
                      <tr key={item.id} className="bg-white dark:bg-slate-900/60">
                        <td className="px-3 py-3 font-extrabold text-slate-800 dark:text-slate-100">
                          {item.empresa || "-"}
                        </td>
                        <td className="px-3 py-3">
                          <div className="font-bold text-slate-700 dark:text-slate-200">
                            {item.servico || "-"}
                          </div>
                          {item.observacoes && (
                            <div className="text-[10px] text-slate-400 mt-0.5 max-w-[260px] truncate">
                              {item.observacoes}
                            </div>
                          )}
                        </td>
                        <td className="px-3 py-3 text-slate-600 dark:text-slate-300">
                          {PERIODICIDADES_ASSINATURA.find(
                            (p) => p.value === item.periodicidade,
                          )?.label || item.periodicidade || "-"}
                        </td>
                        <td className="px-3 py-3 text-center font-mono">
                          {formatDateBR(item.data_inicio)}
                        </td>
                        <td className="px-3 py-3 text-center font-mono font-bold">
                          {formatDateBR(item.data_vencimento)}
                        </td>
                        <td className="px-3 py-3 text-right font-bold">
                          {formatMoneyBR(item.valor)}
                        </td>
                        <td className="px-3 py-3 text-center">
                          {assinaturaAtiva(item.notificar) ? (
                            <span className="inline-flex items-center gap-1 text-indigo-600 font-bold">
                              <BellRing className="w-3.5 h-3.5" />
                              {Number(item.dias_aviso ?? 7)}d
                            </span>
                          ) : (
                            <span className="text-slate-400">Desligado</span>
                          )}
                        </td>
                        <td className="px-3 py-3 text-center">
                          <span className={`inline-flex px-2 py-1 rounded-full text-[9px] font-black ${situacao.className}`}>
                            {situacao.label}
                          </span>
                        </td>
                        <td className="px-3 py-3">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => marcarAssinaturaPaga(item)}
                              disabled={String(item.status || "").toUpperCase() === "PAGA"}
                              className="p-2 rounded-lg text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 disabled:opacity-30 disabled:cursor-not-allowed"
                              title={
                                String(item.status || "").toUpperCase() === "PAGA"
                                  ? "Assinatura já está paga"
                                  : "Marcar como paga sem alterar o vencimento"
                              }
                            >
                              <CheckCircle2 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => editarAssinatura(item)}
                              className="p-2 rounded-lg text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30"
                              title="Editar"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => excluirAssinatura(item)}
                              className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                              title="Excluir"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================

// 3. COMPONENTE DA PLANILHA DE CUSTOS/LEADS

// ==========================================

const PlanilhaMensalView = ({
  tipo,

  titulo,
}: {
  tipo: "custos" | "leads";

  titulo: string;
}) => {
  const [dados, setDados] = useState<any[]>([]);

  const [loading, setLoading] = useState(false);

  const [dragInfo, setDragInfo] = useState<{
    index: number | null;

    plataforma: string | null;
  }>({ index: null, plataforma: null });

  const [mesAno, setMesAno] = useState(() => {
    const hoje = new Date();

    return `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(
      2,

      "0",
    )}`;
  });

  const [filtroEmpresa, setFiltroEmpresa] = useState("");

  const [filtroCampanha, setFiltroCampanha] = useState("");

  const [filtroStatus, setFiltroStatus] = useState(""); // <-- NOVO AQUI

  // Confirmações preenchidas pelo cliente no Portal do Cliente.

  // Ficam separadas dos dados oficiais da agência.

  const [mostrarConfirmacoesCliente, setMostrarConfirmacoesCliente] =
    useState(false);

  const [carregandoConfirmacoesCliente, setCarregandoConfirmacoesCliente] =
    useState(false);

  const [confirmacoesCliente, setConfirmacoesCliente] = useState<
    Record<
      string,
      Array<{
        cliente_id: string;

        cliente_nome: string;

        check: any;

        possui_dados_salvos: boolean;
      }>
    >
  >({});

  const API_URL = `https://sothink.com.br/app/api/api_diario?tipo=${tipo}`;

  const diasDoMes = Array.from({ length: 31 }, (_, i) => i + 1);

  const isFiltered =
    filtroEmpresa.trim() !== "" ||
    filtroCampanha.trim() !== "" ||
    filtroStatus.trim() !== "";

  const isCusto = tipo === "custos";

  const fetchDados = async () => {
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}&action=read&mes_ano=${mesAno}`);

      const data = await res.json();

      setDados(Array.isArray(data) ? data.map(sanitizeApiRow) : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDados();

    setFiltroEmpresa("");

    setFiltroCampanha("");

    // Ao trocar o mês, força uma nova leitura das confirmações do cliente.

    setMostrarConfirmacoesCliente(false);

    setConfirmacoesCliente({});
  }, [mesAno]);

  const empresasUnicas = Array.from(
    new Set(dados.map((d) => d.empresa).filter((e) => e && e.trim() !== "")),
  ).sort();

  const carregarConfirmacoesCliente = async () => {
    if (tipo !== "leads") return;

    setCarregandoConfirmacoesCliente(true);

    try {
      // A API read_client precisa saber qual cliente consultar.

      // Como estamos no painel da agência, buscamos os clientes cadastrados

      // e consultamos a confirmação de cada um somente quando o botão é acionado.

      const clientesResponse = await fetch(
        "https://sothink.com.br/app/api/listar?tabela=clientes",

        { cache: "no-store" },
      );

      if (!clientesResponse.ok) {
        throw new Error(
          `Erro HTTP ${clientesResponse.status} ao carregar clientes.`,
        );
      }

      const clientesData = await clientesResponse.json();

      const clientesLista = Array.isArray(clientesData) ? clientesData : [];

      const resultados = await Promise.all(
        clientesLista.map(async (cliente: any) => {
          if (!cliente?.id) return [];

          try {
            const response = await fetch(
              `https://sothink.com.br/app/api/api_diario?tipo=leads&action=read_client&mes_ano=${encodeURIComponent(
                mesAno,
              )}&cliente_id=${encodeURIComponent(String(cliente.id))}`,

              { cache: "no-store" },
            );

            if (!response.ok) return [];

            const data = await response.json();

            if (!Array.isArray(data)) return [];

            return data.map((lead: any) => {
              const check = lead?.cliente_check || {};

              const possuiDadosSalvos =
                Boolean(check?.id) ||
                diasDoMes.some((dia) => {
                  const valor = check?.[`d${dia}`];

                  return (
                    valor !== null &&
                    valor !== undefined &&
                    String(valor).trim() !== ""
                  );
                });

              return {
                lead_id: String(lead.id),

                cliente_id: String(cliente.id),

                cliente_nome:
                  cliente.nome_fantasia ||
                  cliente.razao_social ||
                  `Cliente ${cliente.id}`,

                check,

                possui_dados_salvos: possuiDadosSalvos,
              };
            });
          } catch (error) {
            console.error(
              `Erro ao carregar confirmação do cliente ${cliente.id}:`,

              error,
            );

            return [];
          }
        }),
      );

      const mapa: Record<
        string,
        Array<{
          cliente_id: string;

          cliente_nome: string;

          check: any;

          possui_dados_salvos: boolean;
        }>
      > = {};

      resultados.flat().forEach((item: any) => {
        if (!item?.lead_id) return;

        if (!mapa[item.lead_id]) {
          mapa[item.lead_id] = [];
        }

        // Evita duplicar o mesmo cliente na mesma campanha.

        const jaExiste = mapa[item.lead_id].some(
          (existente) => existente.cliente_id === item.cliente_id,
        );

        if (!jaExiste) {
          mapa[item.lead_id].push({
            cliente_id: item.cliente_id,

            cliente_nome: item.cliente_nome,

            check: item.check,

            possui_dados_salvos: item.possui_dados_salvos,
          });
        }
      });

      setConfirmacoesCliente(mapa);

      setMostrarConfirmacoesCliente(true);
    } catch (error: any) {
      console.error("Erro ao carregar confirmações dos clientes:", error);

      alert(
        error?.message ||
          "Não foi possível carregar as confirmações preenchidas pelos clientes.",
      );
    } finally {
      setCarregandoConfirmacoesCliente(false);
    }
  };

  const handleToggleConfirmacoesCliente = async () => {
    if (tipo !== "leads") return;

    if (mostrarConfirmacoesCliente) {
      setMostrarConfirmacoesCliente(false);

      return;
    }

    // Se já carregou neste mês, apenas exibe novamente.

    if (Object.keys(confirmacoesCliente).length > 0) {
      setMostrarConfirmacoesCliente(true);

      return;
    }

    await carregarConfirmacoesCliente();
  };

  const handleAddRow = async (plataforma: "Google" | "Meta") => {
    const formData = new FormData();

    formData.append("action", "create");

    formData.append("plataforma", plataforma);

    formData.append("mes_ano", mesAno);

    await fetch(API_URL, { method: "POST", body: formData });

    fetchDados();
  };

  const handleChange = (id: string, field: string, value: string) => {
    setDados((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  };

  const handleBlur = async (item: any) => {
    const formData = new FormData();

    formData.append("action", "update");

    Object.entries(item).forEach(([key, val]) =>
      formData.append(key, val as string),
    );

    await fetch(API_URL, { method: "POST", body: formData });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Remover esta linha?")) return;

    const formData = new FormData();

    formData.append("action", "delete");

    formData.append("id", id);

    await fetch(API_URL, { method: "POST", body: formData });

    setDados((prev) => prev.filter((item) => item.id !== id));
  };

  const handleDragStart = (
    e: React.DragEvent,

    index: number,

    plataforma: string,
  ) => {
    setDragInfo({ index, plataforma });

    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (
    e: React.DragEvent,

    targetIndex: number,

    targetPlataforma: string,

    listaFiltrada: any[],
  ) => {
    e.preventDefault();

    if (
      dragInfo.plataforma !== targetPlataforma ||
      dragInfo.index === null ||
      dragInfo.index === targetIndex
    ) {
      setDragInfo({ index: null, plataforma: null });

      return;
    }

    const novaLista = [...listaFiltrada];

    const itemMovido = novaLista[dragInfo.index];

    novaLista.splice(dragInfo.index, 1);

    novaLista.splice(targetIndex, 0, itemMovido);

    const idsOrdenados = novaLista.map((item) => item.id);

    setDados((prev) => {
      const outros = prev.filter((p) => p.plataforma !== targetPlataforma);

      return [...outros, ...novaLista];
    });

    setDragInfo({ index: null, plataforma: null });

    const formData = new FormData();

    formData.append("action", "update_order");

    formData.append("ids", JSON.stringify(idsOrdenados));

    await fetch(API_URL, { method: "POST", body: formData });
  };

  const calcularTotal = (item: any) => {
    let total = 0;

    for (let i = 1; i <= 31; i++) {
      const val = item[`d${i}`];

      // Se for X não tenta somar

      if (val !== "X" && val !== "x") {
        total += Number(val) || 0;
      }
    }

    return total;
  };

  const renderTable = (plataforma: "Google" | "Meta") => {
    const lista = dados.filter((d) => {
      const matchPlataforma = d.plataforma === plataforma;

      const matchEmpresa = filtroEmpresa === "" || d.empresa === filtroEmpresa;

      const matchCampanha =
        filtroCampanha === "" ||
        (d.campanha &&
          d.campanha.toLowerCase().includes(filtroCampanha.toLowerCase()));

      // <-- NOVO: Verifica se o status bate

      const matchStatus = filtroStatus === "" || d.status_obs === filtroStatus;

      // <-- ATUALIZADO: Inclui matchStatus no retorno

      return matchPlataforma && matchEmpresa && matchCampanha && matchStatus;
    });

    return (
      <div className="bg-slate-50 dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden mb-8">
        <div className="bg-slate-100 dark:bg-slate-800 px-4 py-3 flex justify-between items-center border-b border-slate-200 dark:border-slate-700">
          <h2 className="font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            {plataforma === "Google" ? (
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
                alt="Google"
                className="w-4 h-4"
              />
            ) : (
              <img
                src="data:image/webp;base64,UklGRqIKAABXRUJQVlA4TJUKAAAvWwAPACa71vYvkq1c5HYZ99ku4+5z3GZmu7u7u7u7u7v73kH//lX/nkvAOVohTsZatQndoSOc0D06Gc6xXrhGXhPi0ZFwXwOaueuwpheRRl4hF+DuV8BqnCPRcKIOKkJD/WOxRS6N3YFPSK6N/ZDM4Y/ttBeRO5kEgAEIoFm3bdu2bdu2bWbbtm3btm3bjmHbSIr6b/KZme/vZma3/xOwacCprm6xYUFffdktcl/rM7xyo/AUqAqMr0I3tynPp9bax4T4f2OPoz5X1vlQJ2v8k8nbmTAe0QI4RvI2NvjEvqaal2uYWqdnxtIvJheKPOSO5K4U7hQWd0o3SldKZ4r8FLnJvQZXNf9tcwsStVnpVv0uw0AwkCNAFOBcDQchwLTDMvQx1voOTw3LapT0ZMhJ5kSebtG1gs93oNiv/Pt5Rb2orG70Wk8YCORIwAWqpljQ30z662J+56O4gYUIWa1WR4p/dTa5KIxwt1Agc7FMStrFJaWup51vD7nJ0i0UrM/ffcfrw4ZuF9NSUAGAcYqKbaS76WN1s4Xu6vOTW4QKsVodKEqsaBZVUFi1mwwCnC7L6m0gequarejC+gYWatYveVLOzk1CKpyjxslMVZkAzv1BNw3R2tjtRRbWj7bowepC6UA5MyuRKl+lxmGmSYkTsdtu7rqD8SBLYySedRlKMcf6G1j0Yt3iRPkkqM4zmjisxY1BVw0tLrMN3Y64ocsXFFhnZSVOh4nEpQnBRqWW4JqXzCLUhSIfeR6yn35y9/3+tUWI9VxeVEtrqNNJXhIHmdTyPzf2OhJP1E1dWSqBKStqncIg7zc7mUVg+k8DNjTdrK9ZWQlxU6/PyEhttA+/5e3uzxdg/VKxhc26Dkcc5W1+gIOqPCHUUPDcTHuoAnElZR/F3d+SLsCZfEtP+xvJvR1uTyonCgHWOyWcHnBhocsMYOq8HEeRq+p9x7VQIG78g6iaf9avW8iPLrawWlhOFLqyUQlnh08KsOYlryu4p+yRwnWZNivNUPSaZo8bDRVioWBJmYuYm4dsZBbyW0osq9e0Goos/3beXYDVgdyPMxoCxvFBhhQXFpqNAVyufIUi4k91byEdcOnPoujKn5a8FAKs6WGEq3DOpS6qQqpDnWSE+CunRJugMREhF5mFmL7ftLSEFL/3SSE+dNGAc7nqDSLlGg8oQ0qZoxQUdbh9C2n3VpoHUo093t+JZPWgLsZylUggr2t3WofZGMCzpsaagPGxITeZhfjobS8MSHddhxWcXG0heVJ7UAXzBsNxQYbUOylJg5TyZylgp5vDo0n7zc0HJZyRnnKSC/Ci8aCt/55I/442BnDTawlLKvkgC9GRvNLnGam31Tr3E+BKXfnLogdsJykNsrUUEqG56v51Ug6yZTWihzvdGl9G+lB+6tGhvx6WV7nMAMYIxebWruSEG5R5OaMel1RYPkroQx/6kCdNQbpN/U4Pb6YA3Dg2wICZmSkPlRd1ZmbmhzIz7+1ANSUp6aPRR5XkPhPJm8aZpp7opodTSJDc4AOBJrKnC403Lfy0kI096nFiuEnRqBBjOmlzPurz01vf5U9nAONA5L7Bk9aHFn5CB8NLD1cyMB5JOpUAD5roPRM9rPuKMsCzZiYZIi6tkSudL30BetiJdkEZ9NDiLzXOrxLIdQDkTfuhzU403cxvesPdzQRp3TSFiANcXxc6O+xNH751QvqzUk3inPOr2NNJm73p1rQ4tX39AaRUukZErP339GY0w14MTaQuPRwSAXR4BJGUluZBV/H1Tg23nQwGsIRxWN/hiBGbpoKMhZlgd8Yb0usoLxMHo2DIuPPROmkfSkuzO9BOSU7U6n1gGAB41qJSwzUtVoRp6zlgF/pjU1tUbCYOa4sLPXBj40pF8qKL3jtSu4wGGUd5GM4pTF5MRZnhwszRG1aknrIPCmRr8pU4KeHPS0nypXOm62r60JqWZEZI66IlHOEffViKs8KFWKp/O6n1M5fEQcZXNzli+beLCzXpfYevbBSlpaVug+S6L4hddWJB1hJs8Dc7any09mUMMnXXEiIuq9WhTyPYPRkqvdsoocoA9frYTDoUZiX4so4NJ62aD2njIEuYAtTtoHcdrONLa7fbzU4MU5IipR0XQwVY4kJg1advcQ5/DtCPozD77ExRGu1rEoelUV4GYODazp0m7UNph+sUYAxdN1GqeJoKFDMUx046+PlxBnDCxTmXlTmdTX1uYJCSsp8IT4j981Gl/TntcPvhdrPZjaGT/kOn/jvKkLqyxhMXv/6c0P2usKnb6TT7JY3DphnJRsBSjxc3GtIdfBmW14lKWwXZAC4vKbWYCSGYBw7iOQqpTos3f8BhW91XRPLTDv0Qwfys5Fs7lc4a0iDtJxFDwlEhvOBdI4cHKu/YfilUiMmHCcAO+rcDNakw422H+X00umuLYJpfYKF8f4I/GD/9p3IPE4e1TopCwYGrei9aQmGmOxRl3NjnFHrpixAE5uZZOIH48phRkcasFJM4zBgKHxvx56U+3G4HzF6MdQUPCh3VJBtA45xci+AnnZtG4kyoBOMwFxOByfdmTzrSVneGKYlJXEd1EUynjB2TrksMI27ocHEt/knjsPJeFLukkp+/M/AF89aCTBGr1019LqqlKBXItueOC8ANsDY3y0RNiTGJE6XnisJWqqczLekc3kwNhW9RZfaTQcov6zynSjCNDTYxq5v96Yxga/qLSDF0/XAbUlFmN+YpSVFM3EhwgMdPBbZXlExQriKm3EnKHGZsbZvTmJISHWl1tprPcY6HncBvyryu3YQtLTPZALLtlwNPqxE4E3EPIydKQx2FVKt82jzozWbzOXQe5stU4f4tbKCtNEi5Bs4vtGBAMGgDrCSon5n8ASfKFc4S6W7ocvPFSQ/zYm6j/AraaR0YZOttIsSEqeAEFj8eHxXQx1hGTmTqsiqnhKOCoiuDgGKsPqy9jSCgj5FMBljaE7HRFyoQ53LyHq5qcMLXjJwsDXE0pF7j5+7BYN4KnTXjgE4akTDcXZoB5tstwjsQJ0ebBHDOucK662hRgb34xQ/uZ6Ft50PjZNs1kP47ghfPvoxfgDIyMg7Y+fAzyper631Try8p9vFhVuV28iNwgtxSWIiIu2wBMxg4zDSjJBk1lZPVhHF4sR5wfhEuahaQUYytCEdhzmLcxXlK8oYQwgkGYgDYU2e4q4wGTp3Z5uca6rWP3XfbL5zjYVBJ9lsd/bejQnhv+GWSWvEiEUzeSYVe1nBXQz3X/X+8hJ40I8mgFTWuMVpZ3dSFei/zYPNiFHVuyFb/DZE4zEUSJamNqDAV7np5ex2UcRookgio2y7Cug4nYXctvZIGk9rLCFNlyq3diwnyY9d5+Zevq8PYnih0sJ1eqYhSjEPsham0icTjyngCndPohPEBCltcYih8bradXFIEqdLJF5c6ptqJsTF06eLLuk9Gxv+PDuKGVKnaHa5rdxQ9xs9KH6bNaFNUxlTZZEreiwtgqu5p/UZt2B5SkO1RJTkDuO8azBvCF0wIImpljnNSlCHVZZX+xI7Kqv2MZQ8xaQuTt7LSeTYTZH9zLSw2TPVzC9Db4m8sEspf+5L2hm0Whzcn7YwtpVJ/S50AhQIA"
                alt="Meta"
                className="h-3 w-auto object-contain"
              />
            )}
            {plataforma} Ads
          </h2>

          <div className="flex items-center gap-2">
            {tipo === "leads" && (
              <button
                onClick={handleToggleConfirmacoesCliente}
                disabled={carregandoConfirmacoesCliente}
                className={`cursor-pointer text-white shadow-sm hover:shadow transition-all text-xs px-3 py-1.5 rounded-lg flex items-center gap-1 font-bold disabled:opacity-60 disabled:cursor-not-allowed ${
                  mostrarConfirmacoesCliente
                    ? "bg-slate-600 hover:bg-slate-700"
                    : "bg-emerald-600 hover:bg-emerald-700"
                }`}
                title="Visualizar os leads que o cliente informou como recebidos"
              >
                {carregandoConfirmacoesCliente ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Users className="w-4 h-4" />
                )}

                {carregandoConfirmacoesCliente
                  ? "Carregando..."
                  : mostrarConfirmacoesCliente
                    ? "Ocultar confirmação cliente"
                    : "Ver confirmação cliente"}
              </button>
            )}

            <button
              onClick={() => handleAddRow(plataforma)}
              className="cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm hover:shadow transition-all text-xs px-3 py-1.5 rounded-lg flex items-center gap-1"
            >
              <Plus className="w-4 h-4" /> Nova Linha
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left whitespace-nowrap">
            <thead className="bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300 uppercase font-bold text-[10px]">
              <tr>
                <th className="px-2 py-3 w-10 text-center"></th>

                <th className="px-3 py-3 w-40 min-w-[150px]">Empresa</th>

                <th className="px-3 py-3 w-48 min-w-[200px]">Campanha</th>

                <th className="px-3 py-3 w-32 min-w-[120px]">Status</th>

                {diasDoMes.map((dia) => (
                  <th key={dia} className="px-2 py-3 w-16 text-center">
                    {dia}
                  </th>
                ))}

                {tipo === "leads" && (
                  <th className="px-3 py-3 text-center bg-indigo-50 text-indigo-700">
                    Total
                  </th>
                )}

                <th className="px-3 py-3 text-center">Ações</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-800 dark:text-slate-200">
              {lista.length === 0 ? (
                <tr>
                  <td colSpan={36} className="text-center py-8 text-slate-400">
                    Nenhuma campanha encontrada com estes filtros.
                  </td>
                </tr>
              ) : (
                lista.map((c, index) => {
                  // STATUS COLORIDO

                  const statusVal = safeValue(c.status_obs);

                  const statusColor =
                    statusVal === "OK"
                      ? "text-emerald-700 bg-emerald-100 dark:text-emerald-300 dark:bg-emerald-950/40"
                      : statusVal === "REPROVADO"
                        ? "text-red-700 bg-red-100 dark:text-red-300 dark:bg-red-950/50"
                        : statusVal === "PAUSADA"
                          ? "text-rose-700 bg-rose-100 dark:text-rose-300 dark:bg-rose-950/40"
                          : statusVal === "FINALIZADA"
                            ? "text-amber-700 bg-amber-100 dark:text-amber-300 dark:bg-amber-950/40"
                            : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 bg-transparent";

                  const confirmacoesDaCampanha =
                    tipo === "leads"
                      ? confirmacoesCliente[String(c.id)] || []
                      : [];

                  return (
                    <React.Fragment key={c.id}>
                      <tr
                        className={`bg-slate-50/70 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors group ${
                          dragInfo.index === index &&
                          dragInfo.plataforma === plataforma
                            ? "opacity-50 bg-slate-200 dark:bg-slate-800"
                            : ""
                        }`}
                        draggable={!isFiltered}
                        onDragStart={(e) =>
                          !isFiltered && handleDragStart(e, index, plataforma)
                        }
                        onDragOver={(e) => !isFiltered && handleDragOver(e)}
                        onDrop={(e) =>
                          !isFiltered && handleDrop(e, index, plataforma, lista)
                        }
                      >
                        {/* ÍCONE DE ARRASTAR */}

                        <td className="p-1 text-center text-slate-400">
                          {!isFiltered ? (
                            <div
                              className="cursor-grab hover:text-indigo-600 flex justify-center w-full transition-colors"
                              title="Arraste para reordenar"
                            >
                              <GripVertical className="w-4 h-4" />
                            </div>
                          ) : (
                            <span
                              className="text-[10px] text-slate-300"
                              title="Remova os filtros para ordenar"
                            >
                              -
                            </span>
                          )}
                        </td>

                        <td className="p-1">
                          <input
                            type="text"
                            value={safeValue(c.empresa)}
                            onChange={(e) =>
                              handleChange(c.id, "empresa", e.target.value)
                            }
                            onBlur={() => handleBlur(c)}
                            className="w-full px-2 py-1.5 bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 focus:bg-white dark:focus:bg-slate-950 border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded outline-none font-bold transition-all text-slate-800 dark:text-slate-100"
                            placeholder="Empresa"
                          />
                        </td>

                        <td className="p-1">
                          <input
                            type="text"
                            value={safeValue(c.campanha)}
                            onChange={(e) =>
                              handleChange(c.id, "campanha", e.target.value)
                            }
                            onBlur={() => handleBlur(c)}
                            className="w-full px-2 py-1.5 bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 focus:bg-white dark:focus:bg-slate-950 border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded outline-none transition-all text-slate-600 dark:text-slate-300"
                            placeholder="Nome da Campanha"
                          />
                        </td>

                        <td className="p-1">
                          <select
                            value={statusVal}
                            onChange={(e) =>
                              handleChange(c.id, "status_obs", e.target.value)
                            }
                            onBlur={() => handleBlur(c)}
                            className={`w-full px-1 py-1.5 rounded outline-none font-semibold cursor-pointer transition-colors ${statusColor}`}
                          >
                            <option
                              value=""
                              className="text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900"
                            >
                              Selecione...
                            </option>

                            <option
                              value="OK"
                              className="text-emerald-700 dark:text-emerald-300 bg-white dark:bg-slate-900"
                            >
                              OK
                            </option>

                            <option
                              value="REPROVADO"
                              className="text-red-700 dark:text-red-300 bg-white dark:bg-slate-900"
                            >
                              REPROVADO
                            </option>

                            <option
                              value="PAUSADA"
                              className="text-rose-700 dark:text-rose-300 bg-white dark:bg-slate-900"
                            >
                              PAUSADA
                            </option>

                            <option
                              value="FINALIZADA"
                              className="text-amber-700 dark:text-amber-300 bg-white dark:bg-slate-900"
                            >
                              FINALIZADA
                            </option>
                          </select>
                        </td>

                        {diasDoMes.map((dia) => {
                          const val = safeValue(c[`d${dia}`]);

                          const isX = val.toString().toUpperCase() === "X"; // Verifica se o valor é um X

                          return (
                            <td
                              key={dia}
                              className="p-1 border-l border-slate-200 dark:border-slate-800"
                            >
                              <div
                                className={`flex items-center justify-center rounded px-1 transition-colors ${
                                  isX
                                    ? "bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300" // AQUI: Se for X, fundo amarelo e texto amarelo escuro
                                    : isCusto
                                      ? "hover:bg-emerald-50 dark:hover:bg-emerald-950/30 focus-within:bg-emerald-50 dark:focus-within:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300"
                                      : "hover:bg-indigo-50 dark:hover:bg-indigo-950/30 focus-within:bg-indigo-50 dark:focus-within:bg-indigo-950/30 text-indigo-700 dark:text-indigo-300"
                                }`}
                              >
                                {/* Só mostra o R$ se for Custo E não for "X" */}

                                {isCusto && !isX && val !== "" && (
                                  <span className="text-[10px] font-bold mr-0.5 opacity-60">
                                    R$
                                  </span>
                                )}

                                <input
                                  type="text"
                                  value={val}
                                  onChange={(e) =>
                                    handleChange(
                                      c.id,
                                      `d${dia}`,
                                      e.target.value,
                                    )
                                  }
                                  onBlur={() => handleBlur(c)}
                                  className={`w-10 py-1 text-center bg-transparent rounded outline-none transition-colors ${
                                    isX
                                      ? "text-amber-800 font-bold" // AQUI: Negrito no texto do X
                                      : isCusto
                                        ? "focus:text-emerald-700 font-medium"
                                        : "focus:text-indigo-700 font-medium"
                                  }`}
                                />
                              </div>
                            </td>
                          );
                        })}

                        {tipo === "leads" && (
                          <td className="p-1 text-center font-bold bg-indigo-50/70 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-300 border-l border-indigo-100 dark:border-indigo-900">
                            {calcularTotal(c)}
                          </td>
                        )}

                        <td className="p-1 text-center">
                          <button
                            onClick={() => handleDelete(c.id)}
                            className="text-slate-400 p-1.5 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-slate-800 rounded transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>

                      {tipo === "leads" &&
                        mostrarConfirmacoesCliente &&
                        (confirmacoesDaCampanha.length > 0 ? (
                          confirmacoesDaCampanha.map((confirmacao) => {
                            const check = confirmacao.check || {};

                            const possuiDados = confirmacao.possui_dados_salvos;

                            return (
                              <tr
                                key={`${c.id}-cliente-${confirmacao.cliente_id}`}
                                className="bg-emerald-50/70 dark:bg-emerald-950/20 border-t border-emerald-100 dark:border-emerald-900/60"
                              >
                                <td className="p-1 text-center">
                                  <Users
                                    className="w-4 h-4 text-emerald-600 mx-auto"
                                    aria-label="Confirmação do cliente"
                                  />
                                </td>

                                <td className="px-3 py-2">
                                  <div className="flex flex-col">
                                    <span className="text-[9px] uppercase tracking-wide font-black text-emerald-700">
                                      Confirmação do cliente
                                    </span>

                                    <span
                                      className="font-bold text-slate-800 dark:text-slate-100 max-w-[150px] truncate"
                                      title={confirmacao.cliente_nome}
                                    >
                                      {confirmacao.cliente_nome}
                                    </span>
                                  </div>
                                </td>

                                <td className="px-3 py-2 text-slate-500 dark:text-slate-400 italic">
                                  Leads informados pelo cliente
                                </td>

                                <td className="px-2 py-2 text-center">
                                  <span
                                    className={`inline-flex px-2 py-1 rounded-md text-[9px] font-black ${
                                      possuiDados
                                        ? "bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                                        : "bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-300 dark:border-slate-700"
                                    }`}
                                  >
                                    {possuiDados
                                      ? "CLIENTE CONFIRMOU"
                                      : "SEM DADOS"}
                                  </span>
                                </td>

                                {diasDoMes.map((dia) => {
                                  const valor = safeValue(check[`d${dia}`]);

                                  const preenchido =
                                    valor !== null &&
                                    valor !== undefined &&
                                    String(valor).trim() !== "";

                                  return (
                                    <td
                                      key={dia}
                                      className={`p-1 text-center border-l ${
                                        preenchido
                                          ? "border-emerald-100 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-300"
                                          : "border-slate-200 dark:border-slate-800 text-slate-300 dark:text-slate-600"
                                      }`}
                                    >
                                      <span
                                        className={`inline-flex min-w-[40px] h-7 items-center justify-center rounded font-bold ${
                                          preenchido
                                            ? "bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800 shadow-sm"
                                            : ""
                                        }`}
                                      >
                                        {preenchido ? valor : "-"}
                                      </span>
                                    </td>
                                  );
                                })}

                                <td className="p-1 text-center font-black bg-emerald-100/70 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 border-l border-emerald-200 dark:border-emerald-900">
                                  {calcularTotal(check)}
                                </td>

                                <td className="p-1 text-center text-emerald-600 font-bold">
                                  Visualização
                                </td>
                              </tr>
                            );
                          })
                        ) : (
                          <tr
                            key={`${c.id}-sem-confirmacao`}
                            className="bg-slate-100/70 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800"
                          >
                            <td
                              colSpan={37}
                              className="px-4 py-2 text-[10px] text-slate-400 italic"
                            >
                              ↳ Nenhuma confirmação de cliente vinculada a esta
                              campanha.
                            </td>
                          </tr>
                        ))}
                    </React.Fragment>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {titulo}
          </h1>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Separado por plataforma e mês. Salva ao digitar.
          </p>
        </div>

        {/* ÁREA DE FILTROS SUPERIORES */}

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
          {/* BUSCA POR CAMPANHA */}

          <div className="relative w-full sm:w-48">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              placeholder="Buscar campanha..."
              value={filtroCampanha}
              onChange={(e) => setFiltroCampanha(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-black bg-white border border-slate-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm"
            />
          </div>

          {/* SELETOR DE CLIENTE / EMPRESA */}

          <select
            value={filtroEmpresa}
            onChange={(e) => setFiltroEmpresa(e.target.value)}
            className="cursor-pointer w-full sm:w-48 px-3 py-2 text-black bg-white border border-slate-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm"
          >
            <option value="">Todas as Empresas</option>

            {empresasUnicas.map((emp, index) => (
              <option key={index} value={emp}>
                {emp}
              </option>
            ))}
          </select>

          {/* NOVO: SELETOR DE STATUS */}

          <select
            value={filtroStatus}
            onChange={(e) => setFiltroStatus(e.target.value)}
            className="cursor-pointer w-full sm:w-auto px-3 py-2 text-black bg-white border border-slate-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm"
          >
            <option value="">Todos os Status</option>

            <option value="OK">OK</option>

            <option value="REPROVADO">REPROVADO</option>

            <option value="PAUSADA">PAUSADA</option>

            <option value="FINALIZADA">FINALIZADA</option>
          </select>

          {/* SELETOR DE MÊS */}

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-sm font-bold text-slate-700 dark:text-white hidden sm:block">
              Mês:
            </span>

            <input
              type="month"
              value={mesAno}
              onChange={(e) => setMesAno(e.target.value)}
              className="cursor-pointer w-full sm:w-auto px-3 py-2 text-black bg-white border border-slate-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium text-sm"
            />
          </div>

          {/* NOVO BOTÃO DE EXPORTAR CSV */}

          <button
            onClick={() => exportToCSV(dados, `${tipo}_${mesAno}`)}
            className="cursor-pointer w-full sm:w-auto bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm transition-all text-sm px-3 py-2 rounded-lg flex items-center justify-center gap-2 font-bold"
            title="Baixar Tabela em Excel (CSV)"
          >
            <Download className="w-4 h-4" /> CSV
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-10">
          <Loader2 className="w-8 h-8 animate-spin mx-auto text-indigo-500" />
        </div>
      ) : (
        <>
          {renderTable("Google")}

          {renderTable("Meta")}
        </>
      )}
    </div>
  );
};
