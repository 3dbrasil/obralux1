import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { GlassCard, PageShell } from "@/components/page-shell";
import { KpiCard } from "@/components/design-system/kpi-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ShoppingCart,
  Truck,
  ShieldCheck,
  Award,
  TrendingDown,
  Clock,
  DollarSign,
  PackageCheck,
  Package,
  Plus,
  CheckCircle2,
  AlertCircle,
  Filter,
  Search,
  Star,
  ArrowUpRight,
  Layers,
  Building2,
  Calendar,
  ChevronRight,
  Sparkles,
  Printer,
  Boxes,
  ArrowRightLeft,
  ThumbsUp,
  BadgeCheck,
  Zap,
  Scale,
  FileSpreadsheet,
  AlertTriangle,
  History,
  Check,
} from "lucide-react";

export const Route = createFileRoute("/compras")({
  head: () => ({
    meta: [
      { title: "Módulo Profissional de Compras & Suprimentos · Obralux SaaS" },
      {
        name: "description",
        content:
          "Módulo completo de Compras para construção civil: Solicitações, Cotações, Comparativo de Fornecedores, Menor Preço, Melhor Prazo, Ordens de Compra (PO), Frete, Garantias, Avaliações, Ranking e Integração Automática com Estoque.",
      },
      { property: "og:title", content: "Suprimentos & Compras Obralux ERP" },
      {
        property: "og:description",
        content:
          "Comparativo inteligente de fornecedores com menor preço, melhor prazo e baixa automática no estoque.",
      },
    ],
  }),
  component: ComprasERP,
});

// TYPES & INTERFACES
export type ComprasTab =
  | "solicitacoes"
  | "cotacoes"
  | "comparacao"
  | "pedidos_pos"
  | "entregas_frete"
  | "estoque"
  | "avaliacoes_ranking"
  | "historico";

export interface SolicitacaoItem {
  id: string;
  codigo: string;
  item: string;
  categoria: string;
  quantidade: number;
  unidade: string;
  prioridade: "Urgente" | "Alta" | "Normal";
  solicitante: string;
  ambiente: string;
  data: string;
  status: "Pendente" | "Em Cotação" | "Aprovado" | "Rejeitado";
  observacoes?: string;
}

export interface PropostaCotacao {
  id: string;
  fornecedorId: string;
  fornecedorNome: string;
  fornecedorRating: number;
  precoUnitario: number;
  freteValor: number;
  tipoFrete: "CIF (Incluso)" | "FOB (A Pagar)";
  prazoDias: number;
  garantiaMeses: number;
  condicaoPagamento: string;
  observacoes?: string;
}

export interface CotacaoMapa {
  id: string;
  codigo: string;
  solicitacaoId: string;
  itemNome: string;
  quantidade: number;
  unidade: string;
  categoria: string;
  dataLimite: string;
  status: "Em Aberto" | "Concluída";
  propostas: PropostaCotacao[];
}

export interface OrdemCompraPO {
  id: string;
  codigoPO: string;
  cotacaoId: string;
  itemNome: string;
  fornecedorNome: string;
  quantidade: number;
  unidade: string;
  precoUnitario: number;
  precoTotalItens: number;
  freteValor: number;
  tipoFrete: string;
  precoTotalGeral: number;
  prazoEntregaDias: number;
  garantiaMeses: number;
  statusEntrega: "Aguardando Embarque" | "Em Trânsito" | "Entregue no Canteiro" | "Cancelado";
  dataEmissao: string;
  previsaoEntrega: string;
  dataEntregaEfetiva?: string;
  transportadora: string;
  codigoRastreio: string;
  recebidoNoEstoque: boolean;
}

export interface EstoqueItem {
  id: string;
  codigo: string;
  nome: string;
  categoria: string;
  quantidade: number;
  unidade: string;
  estoqueMinimo: number;
  localizacao: string;
  ultimaAtualizacao: string;
  origemPO?: string;
}

export interface FornecedorRanking {
  id: string;
  rankPos: number;
  nome: string;
  categoria: string;
  rating: number;
  pedidosEntregues: number;
  pontualidadePct: number;
  qualidadePct: number;
  garantiaMediaMeses: number;
}

export interface HistoricoCompra {
  id: string;
  data: string;
  itemNome: string;
  fornecedorNome: string;
  quantidade: number;
  unidade: string;
  precoUnitario: number;
  frete: number;
  poCodigo: string;
}

// INITIAL MOCK DATA
const INITIAL_SOLICITACOES: SolicitacaoItem[] = [
  {
    id: "sol-1",
    codigo: "SOL-101",
    item: "Porcelanato Portobello 120x120 Calacatta Polido",
    categoria: "Revestimentos",
    quantidade: 220,
    unidade: "m²",
    prioridade: "Urgente",
    solicitante: "Arq. Paula Mendonça",
    ambiente: "Living / Sala Integrada",
    data: "2026-07-20",
    status: "Em Cotação",
    observacoes: "Lote único para evitar variação de tonalidade.",
  },
  {
    id: "sol-2",
    codigo: "SOL-102",
    item: "Argamassa AC-III Especial Dupla Colagem Quartzolit",
    categoria: "Insumos Basicos",
    quantidade: 120,
    unidade: "sacos 20kg",
    prioridade: "Normal",
    solicitante: "Eng. Rodrigo Silva",
    ambiente: "Canteiro Geral",
    data: "2026-07-22",
    status: "Aprovado",
    observacoes: "Para assentamento do porcelanato grande formato.",
  },
  {
    id: "sol-3",
    codigo: "SOL-103",
    item: "Torneiras Monocomando Dourado Escovado Deca",
    categoria: "Louças & Metais",
    quantidade: 6,
    unidade: "un",
    prioridade: "Alta",
    solicitante: "Arq. Paula Mendonça",
    ambiente: "Banhos Suítes",
    data: "2026-07-24",
    status: "Em Cotação",
  },
  {
    id: "sol-4",
    codigo: "SOL-104",
    item: "Esquadrias de Alumínio Linha Gold Preto Anodizado",
    categoria: "Esquadrias & Vidros",
    quantidade: 1,
    unidade: "lote",
    prioridade: "Urgente",
    solicitante: "Eng. Rodrigo Silva",
    ambiente: "Fachada & Varanda",
    data: "2026-07-25",
    status: "Pendente",
  },
];

const INITIAL_COTACOES: CotacaoMapa[] = [
  {
    id: "cot-1",
    codigo: "COT-2026-042",
    solicitacaoId: "SOL-101",
    itemNome: "Porcelanato Portobello 120x120 Calacatta Polido",
    quantidade: 220,
    unidade: "m²",
    categoria: "Revestimentos",
    dataLimite: "2026-07-30",
    status: "Em Aberto",
    propostas: [
      {
        id: "prop-1",
        fornecedorId: "forn-1",
        fornecedorNome: "Portobello S.A. Direct",
        fornecedorRating: 4.9,
        precoUnitario: 220, // R$ 220/m²
        freteValor: 1200,
        tipoFrete: "CIF (Incluso)",
        prazoDias: 5,
        garantiaMeses: 60, // 5 anos
        condicaoPagamento: "28 / 56 dias no boleto",
        observacoes: "Entrega direta de fábrica com garantia estendida.",
      },
      {
        id: "prop-2",
        fornecedorId: "forn-2",
        fornecedorNome: "Casa dos Revestimentos Ltda",
        fornecedorRating: 4.6,
        precoUnitario: 205, // R$ 205/m² (Menor Preço Item)
        freteValor: 2500,
        tipoFrete: "FOB (A Pagar)",
        prazoDias: 12,
        garantiaMeses: 36,
        condicaoPagamento: "À vista no PIX 5% desc.",
        observacoes: "Retirada em depósito central.",
      },
      {
        id: "prop-3",
        fornecedorId: "forn-3",
        fornecedorNome: "Eliane & Portobello Prime",
        fornecedorRating: 4.8,
        precoUnitario: 215,
        freteValor: 800,
        tipoFrete: "CIF (Incluso)",
        prazoDias: 3, // Melhor Prazo (3 dias)
        garantiaMeses: 60,
        condicaoPagamento: "30/60/90 no Cartão Corp",
        observacoes: "Pronta entrega em estoque regional.",
      },
    ],
  },
  {
    id: "cot-2",
    codigo: "COT-2026-043",
    solicitacaoId: "SOL-103",
    itemNome: "Torneiras Monocomando Dourado Escovado Deca",
    quantidade: 6,
    unidade: "un",
    categoria: "Louças & Metais",
    dataLimite: "2026-08-02",
    status: "Em Aberto",
    propostas: [
      {
        id: "prop-4",
        fornecedorId: "forn-4",
        fornecedorNome: "Deca Oficial Brasil",
        fornecedorRating: 4.9,
        precoUnitario: 1630,
        freteValor: 0,
        tipoFrete: "CIF (Incluso)",
        prazoDias: 4,
        garantiaMeses: 120, // 10 anos garantia Deca
        condicaoPagamento: "PIX ou 3x sem juros",
        observacoes: "Assistência técnica autorizada no local.",
      },
      {
        id: "prop-5",
        fornecedorId: "forn-5",
        fornecedorNome: "HidroCenter Materiais",
        fornecedorRating: 4.4,
        precoUnitario: 1510, // Menor preço
        freteValor: 180,
        tipoFrete: "FOB (A Pagar)",
        prazoDias: 8,
        garantiaMeses: 60,
        condicaoPagamento: "Boleto 30 dias",
      },
    ],
  },
];

const INITIAL_POS: OrdemCompraPO[] = [
  {
    id: "po-1",
    codigoPO: "PO-2026-801",
    cotacaoId: "COT-2026-040",
    itemNome: "Argamassa AC-III Especial Quartzolit",
    fornecedorNome: "Quartzolit Brasil",
    quantidade: 120,
    unidade: "sacos 20kg",
    precoUnitario: 38,
    precoTotalItens: 4560,
    freteValor: 250,
    tipoFrete: "CIF (Incluso)",
    precoTotalGeral: 4810,
    prazoEntregaDias: 2,
    garantiaMeses: 24,
    statusEntrega: "Em Trânsito",
    dataEmissao: "2026-07-26",
    previsaoEntrega: "2026-07-28",
    transportadora: "Logística Expressa Alfa",
    codigoRastreio: "LOG-889123-BR",
    recebidoNoEstoque: false,
  },
  {
    id: "po-2",
    codigoPO: "PO-2026-800",
    cotacaoId: "COT-2026-039",
    itemNome: "Fitas de LED 24V Warm 2700K 12W/m Lumini",
    fornecedorNome: "Lumini Iluminação",
    quantidade: 60,
    unidade: "metros",
    precoUnitario: 110,
    precoTotalItens: 6600,
    freteValor: 0,
    tipoFrete: "CIF (Incluso)",
    precoTotalGeral: 6600,
    prazoEntregaDias: 3,
    garantiaMeses: 36,
    statusEntrega: "Entregue no Canteiro",
    dataEmissao: "2026-07-20",
    previsaoEntrega: "2026-07-23",
    dataEntregaEfetiva: "2026-07-23",
    transportadora: "Transportadora Mercosul",
    codigoRastreio: "LUM-99120",
    recebidoNoEstoque: true,
  },
];

const INITIAL_ESTOQUE: EstoqueItem[] = [
  {
    id: "est-1",
    codigo: "EST-101",
    nome: "Fitas de LED 24V Warm 2700K 12W/m Lumini",
    categoria: "Iluminação",
    quantidade: 60,
    unidade: "metros",
    estoqueMinimo: 15,
    localizacao: "Almoxarifado Bloco A - Prateleira 3",
    ultimaAtualizacao: "2026-07-23",
    origemPO: "PO-2026-800",
  },
  {
    id: "est-2",
    codigo: "EST-102",
    nome: "Pintura Aveludada Suvinil Toque de Luz (3.6L)",
    categoria: "Pintura",
    quantidade: 35,
    unidade: "galões",
    estoqueMinimo: 10,
    localizacao: "Depósito de Tintas & Revestimentos",
    ultimaAtualizacao: "2026-07-18",
  },
  {
    id: "est-3",
    codigo: "EST-103",
    nome: "Rejunte Epóxi Impermeável Portokoll Cinza",
    categoria: "Insumos",
    quantidade: 18,
    unidade: "baldes 5kg",
    estoqueMinimo: 8,
    localizacao: "Almoxarifado Bloco A - Prateleira 1",
    ultimaAtualizacao: "2026-07-15",
  },
];

const INITIAL_RANKING: FornecedorRanking[] = [
  {
    id: "rank-1",
    rankPos: 1,
    nome: "Portobello S.A. Direct",
    categoria: "Revestimentos Grandes Formatos",
    rating: 4.9,
    pedidosEntregues: 28,
    pontualidadePct: 98,
    qualidadePct: 99,
    garantiaMediaMeses: 60,
  },
  {
    id: "rank-2",
    rankPos: 2,
    nome: "Deca Oficial Brasil",
    categoria: "Louças & Metais Sanitários",
    rating: 4.9,
    pedidosEntregues: 34,
    pontualidadePct: 97,
    qualidadePct: 100,
    garantiaMediaMeses: 120,
  },
  {
    id: "rank-3",
    rankPos: 3,
    nome: "Quartzolit Brasil",
    categoria: "Argamassas & Insumos",
    rating: 4.8,
    pedidosEntregues: 52,
    pontualidadePct: 96,
    qualidadePct: 98,
    garantiaMediaMeses: 24,
  },
  {
    id: "rank-4",
    rankPos: 4,
    nome: "Lumini Iluminação",
    categoria: "Sistemas LED & Perfis Slim",
    rating: 4.7,
    pedidosEntregues: 19,
    pontualidadePct: 94,
    qualidadePct: 97,
    garantiaMediaMeses: 36,
  },
  {
    id: "rank-5",
    rankPos: 5,
    nome: "Marcenaria Nobre Ltda",
    categoria: "Marcenaria Sob Medida",
    rating: 4.5,
    pedidosEntregues: 12,
    pontualidadePct: 90,
    qualidadePct: 96,
    garantiaMediaMeses: 60,
  },
];

const INITIAL_HISTORICO: HistoricoCompra[] = [
  {
    id: "hist-1",
    data: "2026-07-23",
    itemNome: "Fitas de LED 24V Warm 2700K 12W/m Lumini",
    fornecedorNome: "Lumini Iluminação",
    quantidade: 60,
    unidade: "metros",
    precoUnitario: 110,
    frete: 0,
    poCodigo: "PO-2026-800",
  },
  {
    id: "hist-2",
    data: "2026-07-15",
    itemNome: "Pintura Aveludada Suvinil Toque de Luz",
    fornecedorNome: "Suvinil Tintas Direct",
    quantidade: 35,
    unidade: "galões",
    precoUnitario: 320,
    frete: 450,
    poCodigo: "PO-2026-798",
  },
  {
    id: "hist-3",
    data: "2026-07-02",
    itemNome: "Porcelanato Portobello 90x90 Polido",
    fornecedorNome: "Portobello S.A.",
    quantidade: 180,
    unidade: "m²",
    precoUnitario: 195,
    frete: 1100,
    poCodigo: "PO-2026-780",
  },
];

export function ComprasERP() {
  const [activeTab, setActiveTab] = useState<ComprasTab>("solicitacoes");

  // MAIN STATES
  const [solicitacoes, setSolicitacoes] = useState<SolicitacaoItem[]>(INITIAL_SOLICITACOES);
  const [cotacoes, setCotacoes] = useState<CotacaoMapa[]>(INITIAL_COTACOES);
  const [pos, setPos] = useState<OrdemCompraPO[]>(INITIAL_POS);
  const [estoque, setEstoque] = useState<EstoqueItem[]>(INITIAL_ESTOQUE);
  const [ranking, setRanking] = useState<FornecedorRanking[]>(INITIAL_RANKING);
  const [historico, setHistorico] = useState<HistoricoCompra[]>(INITIAL_HISTORICO);

  // Selected Cotacao for Supplier Comparison View
  const [selectedCotacaoId, setSelectedCotacaoId] = useState<string>("cot-1");

  // MODAL STATES
  const [isNewSolicitacaoOpen, setIsNewSolicitacaoOpen] = useState(false);
  const [isNewPropostaOpen, setIsNewPropostaOpen] = useState(false);
  const [isNewEstoqueOpen, setIsNewEstoqueOpen] = useState(false);

  // FORM STATES
  const [solicitacaoForm, setSolicitacaoForm] = useState({
    item: "",
    categoria: "Revestimentos",
    quantidade: "",
    unidade: "m²",
    prioridade: "Normal" as "Urgente" | "Alta" | "Normal",
    ambiente: "Living / Sala Integrada",
    solicitante: "Eng. Responsável",
    observacoes: "",
  });

  const [propostaForm, setPropostaForm] = useState({
    fornecedorNome: "",
    fornecedorRating: "4.8",
    precoUnitario: "",
    freteValor: "0",
    tipoFrete: "CIF (Incluso)" as "CIF (Incluso)" | "FOB (A Pagar)",
    prazoDias: "5",
    garantiaMeses: "36",
    condicaoPagamento: "Boleto 30/60 dias",
    observacoes: "",
  });

  const [estoqueForm, setEstoqueForm] = useState({
    nome: "",
    categoria: "Insumos",
    quantidade: "",
    unidade: "un",
    estoqueMinimo: "10",
    localizacao: "Almoxarifado Central",
  });

  // Active Cotacao object
  const activeCotacao = useMemo(() => {
    return cotacoes.find((c) => c.id === selectedCotacaoId) || cotacoes[0];
  }, [cotacoes, selectedCotacaoId]);

  // Find lowest price proposal & best lead time proposal in active cotação
  const cotacaoHighlights = useMemo(() => {
    if (!activeCotacao || activeCotacao.propostas.length === 0) {
      return { menorPrecoPropId: null, melhorPrazoPropId: null };
    }

    let minTotal = Infinity;
    let menorPrecoPropId = null;

    let minPrazo = Infinity;
    let melhorPrazoPropId = null;

    activeCotacao.propostas.forEach((p) => {
      const totalCost = p.precoUnitario * activeCotacao.quantidade + p.freteValor;
      if (totalCost < minTotal) {
        minTotal = totalCost;
        menorPrecoPropId = p.id;
      }

      if (p.prazoDias < minPrazo) {
        minPrazo = p.prazoDias;
        melhorPrazoPropId = p.id;
      }
    });

    return { menorPrecoPropId, melhorPrazoPropId };
  }, [activeCotacao]);

  // HANDLE CREATING NEW SOLICITAÇÃO
  const handleCreateSolicitacao = (e: React.FormEvent) => {
    e.preventDefault();
    if (!solicitacaoForm.item || !solicitacaoForm.quantidade) {
      toast.error("Preencha o nome do item e a quantidade.");
      return;
    }

    const nextNum = solicitacoes.length + 101;
    const newSol: SolicitacaoItem = {
      id: `sol-${Date.now()}`,
      codigo: `SOL-${nextNum}`,
      item: solicitacaoForm.item,
      categoria: solicitacaoForm.categoria,
      quantidade: parseFloat(solicitacaoForm.quantidade),
      unidade: solicitacaoForm.unidade,
      prioridade: solicitacaoForm.prioridade,
      solicitante: solicitacaoForm.solicitante,
      ambiente: solicitacaoForm.ambiente,
      data: new Date().toISOString().split("T")[0],
      status: "Pendente",
      observacoes: solicitacaoForm.observacoes,
    };

    setSolicitacoes((prev) => [newSol, ...prev]);
    setIsNewSolicitacaoOpen(false);
    toast.success(`Solicitação ${newSol.codigo} registrada no sistema!`, {
      description: "Pronta para abertura de cotações com fornecedores.",
    });
  };

  // HANDLE CONVERTING SOLICITAÇÃO TO COTAÇÃO
  const handleConvertSolicitacaoToCotacao = (sol: SolicitacaoItem) => {
    const nextCotNum = cotacoes.length + 42;
    const newCot: CotacaoMapa = {
      id: `cot-${Date.now()}`,
      codigo: `COT-2026-0${nextCotNum}`,
      solicitacaoId: sol.id,
      itemNome: sol.item,
      quantidade: sol.quantidade,
      unidade: sol.unidade,
      categoria: sol.categoria,
      dataLimite: new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0],
      status: "Em Aberto",
      propostas: [],
    };

    setCotacoes((prev) => [newCot, ...prev]);
    setSolicitacoes((prev) =>
      prev.map((s) => (s.id === sol.id ? { ...s, status: "Em Cotação" } : s)),
    );
    setSelectedCotacaoId(newCot.id);
    setActiveTab("comparacao");

    toast.success(`Cotação ${newCot.codigo} criada para o item!`, {
      description: "Adicione as propostas recebidas dos fornecedores.",
    });
  };

  // HANDLE ADDING PROPOSAL TO COTAÇÃO
  const handleCreateProposta = (e: React.FormEvent) => {
    e.preventDefault();
    if (!propostaForm.fornecedorNome || !propostaForm.precoUnitario) {
      toast.error("Informe o fornecedor e o preço unitário.");
      return;
    }

    if (!activeCotacao) return;

    const newProp: PropostaCotacao = {
      id: `prop-${Date.now()}`,
      fornecedorId: `forn-${Date.now()}`,
      fornecedorNome: propostaForm.fornecedorNome,
      fornecedorRating: parseFloat(propostaForm.fornecedorRating) || 4.8,
      precoUnitario: parseFloat(propostaForm.precoUnitario),
      freteValor: parseFloat(propostaForm.freteValor) || 0,
      tipoFrete: propostaForm.tipoFrete,
      prazoDias: parseInt(propostaForm.prazoDias) || 5,
      garantiaMeses: parseInt(propostaForm.garantiaMeses) || 36,
      condicaoPagamento: propostaForm.condicaoPagamento,
      observacoes: propostaForm.observacoes,
    };

    setCotacoes((prev) =>
      prev.map((c) =>
        c.id === activeCotacao.id ? { ...c, propostas: [...c.propostas, newProp] } : c,
      ),
    );

    setIsNewPropostaOpen(false);
    toast.success(`Proposta de ${newProp.fornecedorNome} anexada à cotação!`);
  };

  // HANDLE APPROVING A PROPOSAL -> GENERATE PURCHASE ORDER (PO)
  const handleApproveProposal = (prop: PropostaCotacao) => {
    if (!activeCotacao) return;

    const totalItens = prop.precoUnitario * activeCotacao.quantidade;
    const totalGeral = totalItens + prop.freteValor;
    const poNum = pos.length + 801;

    const newPO: OrdemCompraPO = {
      id: `po-${Date.now()}`,
      codigoPO: `PO-2026-${poNum}`,
      cotacaoId: activeCotacao.id,
      itemNome: activeCotacao.itemNome,
      fornecedorNome: prop.fornecedorNome,
      quantidade: activeCotacao.quantidade,
      unidade: activeCotacao.unidade,
      precoUnitario: prop.precoUnitario,
      precoTotalItens: totalItens,
      freteValor: prop.freteValor,
      tipoFrete: prop.tipoFrete,
      precoTotalGeral: totalGeral,
      prazoEntregaDias: prop.prazoDias,
      garantiaMeses: prop.garantiaMeses,
      statusEntrega: "Aguardando Embarque",
      dataEmissao: new Date().toISOString().split("T")[0],
      previsaoEntrega: new Date(Date.now() + prop.prazoDias * 86400000).toISOString().split("T")[0],
      transportadora: prop.tipoFrete.includes("CIF")
        ? `${prop.fornecedorNome} Logística`
        : "Transportadora Parceira Obralux",
      codigoRastreio: `TRACK-${Math.floor(100000 + Math.random() * 900000)}`,
      recebidoNoEstoque: false,
    };

    setPos((prev) => [newPO, ...prev]);

    // Mark cotação as concluded and solicitacao as approved
    setCotacoes((prev) =>
      prev.map((c) => (c.id === activeCotacao.id ? { ...c, status: "Concluída" } : c)),
    );
    setSolicitacoes((prev) =>
      prev.map((s) => (s.id === activeCotacao.solicitacaoId ? { ...s, status: "Aprovado" } : s)),
    );

    // Add to history
    const histItem: HistoricoCompra = {
      id: `hist-${Date.now()}`,
      data: newPO.dataEmissao,
      itemNome: newPO.itemNome,
      fornecedorNome: newPO.fornecedorNome,
      quantidade: newPO.quantidade,
      unidade: newPO.unidade,
      precoUnitario: newPO.precoUnitario,
      frete: newPO.freteValor,
      poCodigo: newPO.codigoPO,
    };
    setHistorico((prev) => [histItem, ...prev]);

    setActiveTab("pedidos_pos");
    toast.success(`Ordem de Compra ${newPO.codigoPO} gerada com sucesso!`, {
      description: `Fornecedor: ${newPO.fornecedorNome} · Valor: R$ ${totalGeral.toLocaleString(
        "pt-BR",
      )}.`,
    });
  };

  // HANDLE AUTOMATIC STOCK INTEGRATION WHEN PO IS RECEIVED AT SITE
  const handleReceivePOInStock = (po: OrdemCompraPO) => {
    if (po.recebidoNoEstoque) return;

    // Check if item already exists in stock
    const existingStock = estoque.find((e) => e.nome.toLowerCase() === po.itemNome.toLowerCase());

    const dataHoje = new Date().toISOString().split("T")[0];

    if (existingStock) {
      // Update quantity
      setEstoque((prev) =>
        prev.map((e) =>
          e.id === existingStock.id
            ? {
                ...e,
                quantidade: e.quantidade + po.quantidade,
                ultimaAtualizacao: dataHoje,
                origemPO: po.codigoPO,
              }
            : e,
        ),
      );
    } else {
      // Add new stock item automatically
      const nextEstNum = estoque.length + 104;
      const newStock: EstoqueItem = {
        id: `est-${Date.now()}`,
        codigo: `EST-${nextEstNum}`,
        nome: po.itemNome,
        categoria: "Insumos & Acabamentos",
        quantidade: po.quantidade,
        unidade: po.unidade,
        estoqueMinimo: Math.ceil(po.quantidade * 0.2),
        localizacao: "Almoxarifado Canteiro Central",
        ultimaAtualizacao: dataHoje,
        origemPO: po.codigoPO,
      };
      setEstoque((prev) => [newStock, ...prev]);
    }

    // Update PO status to Entregue & recebidoNoEstoque = true
    setPos((prev) =>
      prev.map((p) =>
        p.id === po.id
          ? {
              ...p,
              statusEntrega: "Entregue no Canteiro",
              recebidoNoEstoque: true,
              dataEntregaEfetiva: dataHoje,
            }
          : p,
      ),
    );

    toast.success(`Integração Automática com Estoque realizada!`, {
      description: `+${po.quantidade} ${po.unidade} de "${po.itemNome}" adicionados ao Estoque da Obra via ${po.codigoPO}.`,
    });
  };

  // HANDLE MANUAL STOCK ITEM ADD
  const handleCreateEstoqueItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!estoqueForm.nome || !estoqueForm.quantidade) {
      toast.error("Preencha o nome e a quantidade do item.");
      return;
    }

    const nextCode = estoque.length + 105;
    const newItem: EstoqueItem = {
      id: `est-${Date.now()}`,
      codigo: `EST-${nextCode}`,
      nome: estoqueForm.nome,
      categoria: estoqueForm.categoria,
      quantidade: parseFloat(estoqueForm.quantidade),
      unidade: estoqueForm.unidade,
      estoqueMinimo: parseFloat(estoqueForm.estoqueMinimo) || 5,
      localizacao: estoqueForm.localizacao,
      ultimaAtualizacao: new Date().toISOString().split("T")[0],
    };

    setEstoque((prev) => [newItem, ...prev]);
    setIsNewEstoqueOpen(false);
    toast.success(`Item ${newItem.codigo} cadastrado no Estoque!`);
  };

  // CALCULATE GLOBAL PROCUREMENT KPIS
  const totalSolicitacoesCount = solicitacoes.length;
  const cotacoesAbertasCount = cotacoes.filter((c) => c.status === "Em Aberto").length;
  const posTotalValor = pos.reduce((acc, p) => acc + p.precoTotalGeral, 0);
  const entregasRealizadasCount = pos.filter(
    (p) => p.statusEntrega === "Entregue no Canteiro",
  ).length;

  return (
    <PageShell
      title="Módulo Profissional de Compras & Suprimentos"
      subtitle="Fluxo unificado para construção civil: Solicitações, Mapa de Cotações com Menor Preço e Melhor Prazo, Comparativo de Fornecedores, Ordens de Compra (PO), Fretes, Garantias, Avaliações/Ranking e Integração Automática com Estoque."
      actions={
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              toast.info("Exportando relatório completo de Suprimentos (PDF/Excel)...")
            }
            className="rounded-xl h-9 text-xs gap-1.5 border-border/60 hover:bg-muted/40 cursor-pointer"
          >
            <Printer className="h-4 w-4 text-amber-500" /> Exportar Suprimentos
          </Button>

          <Button
            size="sm"
            onClick={() => setIsNewSolicitacaoOpen(true)}
            className="rounded-xl h-9 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm gap-1.5 cursor-pointer"
          >
            <Plus className="h-4 w-4" /> Nova Solicitação de Compra
          </Button>
        </div>
      }
    >
      {/* NAVIGATION TABS BAR */}
      <GlassCard className="p-2 space-y-2">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {[
            {
              id: "solicitacoes",
              label: "1. Solicitações",
              icon: ShoppingCart,
              count: solicitacoes.length,
            },
            {
              id: "cotacoes",
              label: "2. Cotações Ativas",
              icon: Layers,
              count: cotacoesAbertasCount,
            },
            {
              id: "comparacao",
              label: "3. Comparativo & Menor Preço",
              icon: Scale,
              badge: "AI Compare",
            },
            {
              id: "pedidos_pos",
              label: "4. Ordens de Compra (PO)",
              icon: FileSpreadsheet,
              count: pos.length,
            },
            { id: "entregas_frete", label: "5. Entrega & Frete", icon: Truck },
            { id: "estoque", label: "6. Estoque do Canteiro", icon: Boxes, badge: "Auto Sync" },
            { id: "avaliacoes_ranking", label: "7. Ranking Fornecedores", icon: Award },
            { id: "historico", label: "8. Histórico de Preços", icon: History },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as ComprasTab)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? "bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                      isActive
                        ? "bg-slate-950/20 text-slate-950"
                        : "bg-muted/60 text-muted-foreground"
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
                {tab.badge && (
                  <span className="text-[9px] font-mono uppercase bg-emerald-500/20 text-emerald-500 border border-emerald-500/30 px-1 rounded">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </GlassCard>

      {/* TOP GLOBAL KPIS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Solicitações em Carteira"
          value={`${totalSolicitacoesCount} itens`}
          sub={`${solicitacoes.filter((s) => s.prioridade === "Urgente").length} com prioridade urgente`}
          icon={ShoppingCart}
          tone="amber"
        />
        <KpiCard
          label="Cotações em Disputa"
          value={`${cotacoesAbertasCount} mapas`}
          sub="Comparativo de menor preço x prazo"
          icon={Scale}
          tone="gold"
        />
        <KpiCard
          label="Total em Ordens de Compra (PO)"
          value={`R$ ${(posTotalValor / 1000).toFixed(1)}k`}
          sub={`${pos.length} ordens geradas para obra`}
          icon={DollarSign}
          tone="emerald"
        />
        <KpiCard
          label="Entregas no Canteiro & Estoque"
          value={`${entregasRealizadasCount} de ${pos.length}`}
          delta="Integração Automática 100%"
          isPositive={true}
          sub="Dar baixa alimenta estoque real"
          icon={PackageCheck}
          tone="emerald"
        />
      </div>

      {/* TAB 1: SOLICITAÇÕES DE COMPRA */}
      {activeTab === "solicitacoes" && (
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Demandas do Canteiro
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Solicitações de Compra de Materiais
                </h3>
              </div>
              <Button
                size="sm"
                onClick={() => setIsNewSolicitacaoOpen(true)}
                className="h-8 text-xs bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold cursor-pointer"
              >
                + Criar Solicitação
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border/40 text-muted-foreground uppercase text-[10px] font-bold tracking-wider font-mono">
                    <th className="py-2.5 px-3">Código</th>
                    <th className="py-2.5 px-3">Item / Especificação</th>
                    <th className="py-2.5 px-3">Categoria</th>
                    <th className="py-2.5 px-3">Qtd / Unidade</th>
                    <th className="py-2.5 px-3">Ambiente</th>
                    <th className="py-2.5 px-3">Prioridade</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3 text-center">Ação ERP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {solicitacoes.map((sol) => (
                    <tr key={sol.id} className="hover:bg-muted/20 transition-colors">
                      <td className="py-3 px-3 font-mono font-bold text-amber-500">{sol.codigo}</td>
                      <td className="py-3 px-3">
                        <p className="font-semibold text-foreground">{sol.item}</p>
                        <p className="text-[10px] text-muted-foreground">
                          Por: {sol.solicitante} · {sol.data}
                        </p>
                      </td>
                      <td className="py-3 px-3 text-muted-foreground">{sol.categoria}</td>
                      <td className="py-3 px-3 font-mono font-bold text-foreground">
                        {sol.quantidade} {sol.unidade}
                      </td>
                      <td className="py-3 px-3 text-muted-foreground">{sol.ambiente}</td>
                      <td className="py-3 px-3">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                            sol.prioridade === "Urgente"
                              ? "bg-rose-500/15 text-rose-500 border border-rose-500/30"
                              : sol.prioridade === "Alta"
                                ? "bg-amber-500/15 text-amber-500 border border-amber-500/30"
                                : "bg-muted/40 text-muted-foreground"
                          }`}
                        >
                          {sol.prioridade}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <Badge variant="outline" className="text-[10px] font-mono">
                          {sol.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-3 text-center">
                        {sol.status === "Pendente" || sol.status === "Em Cotação" ? (
                          <Button
                            size="sm"
                            onClick={() => handleConvertSolicitacaoToCotacao(sol)}
                            className="h-7 px-2.5 text-[10px] bg-amber-500 text-slate-950 hover:bg-amber-600 font-bold rounded-lg cursor-pointer gap-1"
                          >
                            <Scale className="h-3 w-3" /> Abrir Cotação
                          </Button>
                        ) : (
                          <span className="text-[10px] text-emerald-500 font-mono font-bold">
                            <CheckCircle2 className="h-3.5 w-3.5 inline mr-1" /> Cotação Aberta
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      )}

      {/* TAB 2: COTAÇÕES ATIVAS */}
      {activeTab === "cotacoes" && (
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Disputa de Fornecedores
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Mapas de Cotação Ativos
                </h3>
              </div>
              <Badge
                variant="outline"
                className="border-amber-500/30 text-amber-500 bg-amber-500/10 font-mono"
              >
                {cotacoes.length} Processos de Cotação
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cotacoes.map((cot) => {
                const isSelected = cot.id === selectedCotacaoId;
                return (
                  <div
                    key={cot.id}
                    className={`p-4 rounded-2xl border transition-all ${
                      isSelected
                        ? "border-amber-500 bg-amber-500/5 shadow-md shadow-amber-500/10"
                        : "border-border/40 bg-muted/20 hover:border-amber-500/40"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono text-[10px] font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md">
                          {cot.codigo}
                        </span>
                        <h4 className="font-bold text-base text-foreground mt-2">{cot.itemNome}</h4>
                        <p className="text-xs text-muted-foreground font-mono mt-0.5">
                          Qtd Solicitada:{" "}
                          <strong className="text-foreground">
                            {cot.quantidade} {cot.unidade}
                          </strong>
                        </p>
                      </div>

                      <Badge
                        variant="outline"
                        className={`font-mono text-[10px] ${
                          cot.status === "Em Aberto"
                            ? "border-amber-500/30 text-amber-500 bg-amber-500/10"
                            : "border-emerald-500/30 text-emerald-500 bg-emerald-500/10"
                        }`}
                      >
                        {cot.status}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between pt-3 mt-3 border-t border-border/30 text-xs">
                      <span className="text-muted-foreground">
                        Propostas Recebidas:{" "}
                        <strong className="text-foreground">
                          {cot.propostas.length} fornecedores
                        </strong>
                      </span>

                      <Button
                        size="sm"
                        onClick={() => {
                          setSelectedCotacaoId(cot.id);
                          setActiveTab("comparacao");
                        }}
                        className="h-7 text-[11px] bg-amber-500 text-slate-950 font-bold rounded-xl cursor-pointer gap-1"
                      >
                        Ver Comparativo <ChevronRight className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>
      )}

      {/* TAB 3: COMPARATIVO DE FORNECEDORES (MENOR PREÇO & MELHOR PRAZO) */}
      {activeTab === "comparacao" && activeCotacao && (
        <div className="space-y-6">
          <GlassCard className="space-y-5">
            {/* Active Quotation Selector Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/40 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-amber-500 bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded-md">
                    {activeCotacao.codigo}
                  </span>
                  <Badge
                    variant="outline"
                    className="border-emerald-500/30 text-emerald-500 bg-emerald-500/10 text-[10px] font-mono"
                  >
                    Mapa de Comparativo Inteligente
                  </Badge>
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground mt-1">
                  {activeCotacao.itemNome} ({activeCotacao.quantidade} {activeCotacao.unidade})
                </h3>
              </div>

              {/* Selector for other quotations */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground font-medium">Selecionar Item:</span>
                <select
                  value={activeCotacao.id}
                  onChange={(e) => setSelectedCotacaoId(e.target.value)}
                  className="h-9 text-xs rounded-xl bg-muted/20 border border-border/50 px-3 text-foreground font-bold"
                >
                  {cotacoes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.codigo} - {c.itemNome}
                    </option>
                  ))}
                </select>

                <Button
                  size="sm"
                  onClick={() => setIsNewPropostaOpen(true)}
                  className="h-9 text-xs bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl gap-1 cursor-pointer shrink-0"
                >
                  <Plus className="h-4 w-4" /> Anexar Proposta
                </Button>
              </div>
            </div>

            {/* HIGHLIGHTS CARDS: MENOR PREÇO & MELHOR PRAZO */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Menor Preço Highlight */}
              {(() => {
                const propMenor = activeCotacao.propostas.find(
                  (p) => p.id === cotacaoHighlights.menorPrecoPropId,
                );
                if (!propMenor) return null;
                const totalCost =
                  propMenor.precoUnitario * activeCotacao.quantidade + propMenor.freteValor;

                return (
                  <div className="p-4 rounded-2xl border-2 border-emerald-500/60 bg-emerald-500/10 space-y-2 relative overflow-hidden">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-500 flex items-center gap-1.5 bg-emerald-500/20 px-2.5 py-1 rounded-full border border-emerald-500/30">
                        <TrendingDown className="h-4 w-4" /> Vencedor: Menor Preço Total
                      </span>
                      <span className="text-xs font-mono font-bold text-emerald-400">
                        ⭐ {propMenor.fornecedorRating} / 5.0
                      </span>
                    </div>

                    <h4 className="font-bold text-lg text-foreground pt-1">
                      {propMenor.fornecedorNome}
                    </h4>

                    <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                      <div>
                        <span className="text-muted-foreground block text-[10px]">
                          Preço Unitário
                        </span>
                        <span className="font-bold text-foreground">
                          R$ {propMenor.precoUnitario.toLocaleString("pt-BR")}/
                          {activeCotacao.unidade}
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground block text-[10px]">
                          Custo Total c/ Frete
                        </span>
                        <span className="font-extrabold text-emerald-400 text-sm">
                          R$ {totalCost.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-2 border-t border-emerald-500/20">
                      <span>
                        Frete: {propMenor.tipoFrete} (R$ {propMenor.freteValor})
                      </span>
                      <span>Prazo: {propMenor.prazoDias} dias</span>
                    </div>

                    <Button
                      size="sm"
                      onClick={() => handleApproveProposal(propMenor)}
                      className="w-full mt-2 h-8 text-xs bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-xl cursor-pointer gap-1"
                    >
                      <CheckCircle2 className="h-4 w-4" /> Aprovar e Emitir PO (Ordem de Compra)
                    </Button>
                  </div>
                );
              })()}

              {/* Melhor Prazo Highlight */}
              {(() => {
                const propPrazo = activeCotacao.propostas.find(
                  (p) => p.id === cotacaoHighlights.melhorPrazoPropId,
                );
                if (!propPrazo) return null;
                const totalCost =
                  propPrazo.precoUnitario * activeCotacao.quantidade + propPrazo.freteValor;

                return (
                  <div className="p-4 rounded-2xl border-2 border-amber-500/60 bg-amber-500/10 space-y-2 relative overflow-hidden">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-amber-500 flex items-center gap-1.5 bg-amber-500/20 px-2.5 py-1 rounded-full border border-amber-500/30">
                        <Zap className="h-4 w-4" /> Vencedor: Melhor Prazo de Entrega
                      </span>
                      <span className="text-xs font-mono font-bold text-amber-400">
                        ⭐ {propPrazo.fornecedorRating} / 5.0
                      </span>
                    </div>

                    <h4 className="font-bold text-lg text-foreground pt-1">
                      {propPrazo.fornecedorNome}
                    </h4>

                    <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                      <div>
                        <span className="text-muted-foreground block text-[10px]">
                          Prazo de Entrega
                        </span>
                        <span className="font-extrabold text-amber-400 text-sm">
                          {propPrazo.prazoDias} dias úteis
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground block text-[10px]">
                          Custo Total c/ Frete
                        </span>
                        <span className="font-bold text-foreground">
                          R$ {totalCost.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-2 border-t border-amber-500/20">
                      <span>Garantia: {propPrazo.garantiaMeses} meses</span>
                      <span>Pagto: {propPrazo.condicaoPagamento}</span>
                    </div>

                    <Button
                      size="sm"
                      onClick={() => handleApproveProposal(propPrazo)}
                      className="w-full mt-2 h-8 text-xs bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl cursor-pointer gap-1"
                    >
                      <CheckCircle2 className="h-4 w-4" /> Aprovar por Rapidez (Emitir PO)
                    </Button>
                  </div>
                );
              })()}
            </div>

            {/* SIDE-BY-SIDE MATRIX TABLE */}
            <div className="space-y-2">
              <h4 className="font-bold text-sm text-foreground uppercase tracking-wider font-mono text-muted-foreground">
                Matriz Comparativa Detalhada
              </h4>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-border/40 text-muted-foreground uppercase text-[10px] font-bold tracking-wider font-mono bg-muted/30">
                      <th className="py-3 px-3">Fornecedor & Rating</th>
                      <th className="py-3 px-3 text-right">Preço Unitário</th>
                      <th className="py-3 px-3 text-right">Valor Total Itens</th>
                      <th className="py-3 px-3 text-right">Frete (R$ + Tipo)</th>
                      <th className="py-3 px-3 text-right">Custo Total Final</th>
                      <th className="py-3 px-3 text-center">Prazo (Dias)</th>
                      <th className="py-3 px-3 text-center">Garantia</th>
                      <th className="py-3 px-3">Condições Pagto</th>
                      <th className="py-3 px-3 text-center">Ação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    {activeCotacao.propostas.map((p) => {
                      const totalItens = p.precoUnitario * activeCotacao.quantidade;
                      const totalGeral = totalItens + p.freteValor;

                      const isMenorPreco = p.id === cotacaoHighlights.menorPrecoPropId;
                      const isMelhorPrazo = p.id === cotacaoHighlights.melhorPrazoPropId;

                      return (
                        <tr
                          key={p.id}
                          className={`hover:bg-muted/20 transition-colors ${
                            isMenorPreco ? "bg-emerald-500/5" : ""
                          }`}
                        >
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-foreground">{p.fornecedorNome}</span>
                              <Badge
                                variant="outline"
                                className="text-[9px] font-mono text-amber-500"
                              >
                                ⭐ {p.fornecedorRating}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-1 mt-1">
                              {isMenorPreco && (
                                <span className="text-[9px] font-extrabold uppercase bg-emerald-500/20 text-emerald-500 border border-emerald-500/30 px-1.5 py-0.2 rounded">
                                  Menor Preço
                                </span>
                              )}
                              {isMelhorPrazo && (
                                <span className="text-[9px] font-extrabold uppercase bg-amber-500/20 text-amber-500 border border-amber-500/30 px-1.5 py-0.2 rounded">
                                  Melhor Prazo
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-3 text-right font-mono font-bold text-foreground">
                            R${" "}
                            {p.precoUnitario.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                          </td>
                          <td className="py-3 px-3 text-right font-mono text-muted-foreground">
                            R$ {totalItens.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                          </td>
                          <td className="py-3 px-3 text-right font-mono">
                            <span className="font-bold text-foreground">
                              R$ {p.freteValor.toLocaleString("pt-BR")}
                            </span>
                            <span className="block text-[9px] text-muted-foreground">
                              {p.tipoFrete}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-right font-mono font-extrabold text-emerald-400 text-sm">
                            R$ {totalGeral.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                          </td>
                          <td className="py-3 px-3 text-center font-mono font-bold text-foreground">
                            {p.prazoDias} dias
                          </td>
                          <td className="py-3 px-3 text-center font-mono text-amber-500 font-bold">
                            {p.garantiaMeses} meses
                          </td>
                          <td className="py-3 px-3 text-[11px] text-muted-foreground">
                            {p.condicaoPagamento}
                          </td>
                          <td className="py-3 px-3 text-center">
                            <Button
                              size="sm"
                              onClick={() => handleApproveProposal(p)}
                              className="h-7 px-2.5 text-[10px] bg-amber-500 text-slate-950 hover:bg-amber-600 font-bold rounded-lg cursor-pointer"
                            >
                              Gerar PO
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      {/* TAB 4: ORDENS DE COMPRA (POS) */}
      {activeTab === "pedidos_pos" && (
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Documentos Oficiais de Compra
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Ordens de Compra (PO - Purchase Orders)
                </h3>
              </div>
              <Badge
                variant="outline"
                className="border-emerald-500/30 text-emerald-500 bg-emerald-500/10 font-mono"
              >
                {pos.length} Ordens Ativas
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pos.map((po) => (
                <div
                  key={po.id}
                  className="p-4 rounded-2xl border border-border/40 bg-muted/20 space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="font-mono text-[10px] font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md">
                        {po.codigoPO}
                      </span>
                      <h4 className="font-bold text-base text-foreground mt-1.5">{po.itemNome}</h4>
                      <p className="text-xs text-muted-foreground">
                        Fornecedor: <strong className="text-foreground">{po.fornecedorNome}</strong>
                      </p>
                    </div>

                    <Badge
                      variant="outline"
                      className={`text-[10px] font-mono ${
                        po.statusEntrega === "Entregue no Canteiro"
                          ? "border-emerald-500/30 text-emerald-500 bg-emerald-500/10"
                          : "border-amber-500/30 text-amber-500 bg-amber-500/10"
                      }`}
                    >
                      {po.statusEntrega}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs font-mono p-3 rounded-xl bg-card border border-border/40">
                    <div>
                      <span className="text-muted-foreground block text-[10px]">Quantidade</span>
                      <span className="font-bold text-foreground">
                        {po.quantidade} {po.unidade}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted-foreground block text-[10px]">Valor Total</span>
                      <span className="font-bold text-emerald-400">
                        R$ {po.precoTotalGeral.toLocaleString("pt-BR")}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted-foreground block text-[10px]">Garantia</span>
                      <span className="font-bold text-amber-500">{po.garantiaMeses} meses</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-muted-foreground font-mono text-[11px]">
                      Previsão: <strong>{po.previsaoEntrega}</strong>
                    </span>

                    {po.recebidoNoEstoque ? (
                      <span className="text-xs text-emerald-500 font-bold flex items-center gap-1 font-mono">
                        <CheckCircle2 className="h-4 w-4" /> Baixado no Estoque
                      </span>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => handleReceivePOInStock(po)}
                        className="h-8 text-xs bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-xl gap-1.5 cursor-pointer shadow-sm"
                      >
                        <Boxes className="h-3.5 w-3.5" /> Dar Baixa / Receber no Estoque
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}

      {/* TAB 5: ENTREGAS & FRETE */}
      {activeTab === "entregas_frete" && (
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Rastreamento Logístico
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Gestão de Entregas, Frete & Garantias
                </h3>
              </div>
              <Badge
                variant="outline"
                className="border-amber-500/30 text-amber-500 bg-amber-500/10 font-mono"
              >
                FOB & CIF
              </Badge>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border/40 text-muted-foreground uppercase text-[10px] font-bold tracking-wider font-mono">
                    <th className="py-2.5 px-3">Código PO</th>
                    <th className="py-2.5 px-3">Material & Fornecedor</th>
                    <th className="py-2.5 px-3">Transportadora & Rastreio</th>
                    <th className="py-2.5 px-3 text-right">Custo Frete</th>
                    <th className="py-2.5 px-3 font-mono">Tipo Frete</th>
                    <th className="py-2.5 px-3">Garantia</th>
                    <th className="py-2.5 px-3 text-center">Status Entrega</th>
                    <th className="py-2.5 px-3 text-center">Ação Estoque</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {pos.map((po) => (
                    <tr key={po.id} className="hover:bg-muted/20 transition-colors">
                      <td className="py-3 px-3 font-mono font-bold text-amber-500">
                        {po.codigoPO}
                      </td>
                      <td className="py-3 px-3">
                        <p className="font-semibold text-foreground">{po.itemNome}</p>
                        <p className="text-[10px] text-muted-foreground">{po.fornecedorNome}</p>
                      </td>
                      <td className="py-3 px-3">
                        <p className="font-medium text-foreground">{po.transportadora}</p>
                        <p className="text-[10px] font-mono text-muted-foreground">
                          {po.codigoRastreio}
                        </p>
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-foreground">
                        R$ {po.freteValor.toLocaleString("pt-BR")}
                      </td>
                      <td className="py-3 px-3 font-mono text-muted-foreground">{po.tipoFrete}</td>
                      <td className="py-3 px-3 text-amber-500 font-bold font-mono">
                        {po.garantiaMeses} meses
                      </td>
                      <td className="py-3 px-3 text-center">
                        <Badge variant="outline" className="text-[10px] font-mono">
                          {po.statusEntrega}
                        </Badge>
                      </td>
                      <td className="py-3 px-3 text-center">
                        {po.recebidoNoEstoque ? (
                          <span className="text-[10px] text-emerald-500 font-mono font-bold">
                            <CheckCircle2 className="h-3.5 w-3.5 inline mr-1" /> Recebido
                          </span>
                        ) : (
                          <Button
                            size="sm"
                            onClick={() => handleReceivePOInStock(po)}
                            className="h-7 px-2.5 text-[10px] bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-600 rounded-lg cursor-pointer"
                          >
                            Dar Entrada
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      )}

      {/* TAB 6: ESTOQUE DO CANTEIRO (INTEGRAÇÃO AUTOMÁTICA) */}
      {activeTab === "estoque" && (
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/40 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                    Almoxarifado da Obra
                  </p>
                  <Badge
                    variant="outline"
                    className="border-emerald-500/30 text-emerald-500 bg-emerald-500/10 text-[9px] font-mono"
                  >
                    Integração Automática com Compras
                  </Badge>
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Estoque de Materiais no Canteiro
                </h3>
              </div>

              <Button
                size="sm"
                onClick={() => setIsNewEstoqueOpen(true)}
                className="h-8 text-xs bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold cursor-pointer"
              >
                + Entrada Manual de Estoque
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {estoque.map((item) => {
                const isAbaixoMinimo = item.quantidade <= item.estoqueMinimo;

                return (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl border border-border/40 bg-muted/20 space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="font-mono text-[10px] font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md">
                          {item.codigo}
                        </span>
                        <h4 className="font-bold text-sm text-foreground mt-1.5">{item.nome}</h4>
                        <p className="text-[10px] text-muted-foreground">{item.categoria}</p>
                      </div>

                      {isAbaixoMinimo && (
                        <Badge
                          variant="outline"
                          className="border-rose-500/30 text-rose-500 bg-rose-500/10 font-mono text-[9px]"
                        >
                          Abaixo do Mínimo
                        </Badge>
                      )}
                    </div>

                    <div className="p-3 rounded-xl bg-card border border-border/40 flex items-center justify-between font-mono">
                      <div>
                        <span className="text-[10px] text-muted-foreground block">Saldo Atual</span>
                        <span className="font-extrabold text-lg text-emerald-400">
                          {item.quantidade} {item.unidade}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-muted-foreground block">
                          Mínimo Recomendado
                        </span>
                        <span className="font-bold text-muted-foreground">
                          {item.estoqueMinimo} {item.unidade}
                        </span>
                      </div>
                    </div>

                    <div className="text-[10px] text-muted-foreground space-y-1 font-mono pt-1 border-t border-border/30">
                      <p>
                        Local: <strong className="text-foreground">{item.localizacao}</strong>
                      </p>
                      {item.origemPO && (
                        <p className="text-amber-500">
                          Entrada Automática via Ordem de Compra: <strong>{item.origemPO}</strong>
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>
      )}

      {/* TAB 7: AVALIAÇÕES & RANKING DE FORNECEDORES */}
      {activeTab === "avaliacoes_ranking" && (
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Qualificação & Performance
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Ranking & Avaliação de Fornecedores
                </h3>
              </div>
              <Badge
                variant="outline"
                className="border-amber-500/30 text-amber-500 bg-amber-500/10 font-mono"
              >
                Score Homologado
              </Badge>
            </div>

            <div className="space-y-3">
              {ranking.map((forn) => (
                <div
                  key={forn.id}
                  className="p-4 rounded-2xl border border-border/40 bg-muted/20 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-9 w-9 rounded-xl flex items-center justify-center font-bold font-mono text-sm ${
                        forn.rankPos === 1
                          ? "bg-amber-500 text-slate-950 font-extrabold shadow-md shadow-amber-500/30"
                          : forn.rankPos === 2
                            ? "bg-slate-300 text-slate-950 font-bold"
                            : "bg-muted/60 text-muted-foreground"
                      }`}
                    >
                      #{forn.rankPos}
                    </span>

                    <div>
                      <h4 className="font-bold text-base text-foreground">{forn.nome}</h4>
                      <p className="text-xs text-muted-foreground">{forn.categoria}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
                    <div>
                      <span className="text-muted-foreground block text-[10px]">
                        Avaliação Geral
                      </span>
                      <span className="font-bold text-amber-500 flex items-center gap-1">
                        ⭐ {forn.rating} / 5.0
                      </span>
                    </div>

                    <div>
                      <span className="text-muted-foreground block text-[10px]">Pontualidade</span>
                      <span className="font-bold text-emerald-400">{forn.pontualidadePct}%</span>
                    </div>

                    <div>
                      <span className="text-muted-foreground block text-[10px]">
                        Qualidade Materiais
                      </span>
                      <span className="font-bold text-foreground">{forn.qualidadePct}%</span>
                    </div>

                    <div>
                      <span className="text-muted-foreground block text-[10px]">
                        Garantia Média
                      </span>
                      <span className="font-bold text-amber-500">
                        {forn.garantiaMediaMeses} meses
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}

      {/* TAB 8: HISTÓRICO DE PREÇOS */}
      {activeTab === "historico" && (
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between border-b border-border/40 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-semibold text-muted-foreground">
                  Trilha de Auditoria
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Histórico de Compras & Evolução de Preços
                </h3>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border/40 text-muted-foreground uppercase text-[10px] font-bold tracking-wider font-mono">
                    <th className="py-2.5 px-3">Data</th>
                    <th className="py-2.5 px-3">Código PO</th>
                    <th className="py-2.5 px-3">Item / Material</th>
                    <th className="py-2.5 px-3">Fornecedor</th>
                    <th className="py-2.5 px-3 text-right">Quantidade</th>
                    <th className="py-2.5 px-3 text-right">Preço Unitário</th>
                    <th className="py-2.5 px-3 text-right">Frete</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {historico.map((h) => (
                    <tr key={h.id} className="hover:bg-muted/20 transition-colors">
                      <td className="py-3 px-3 font-mono text-muted-foreground">{h.data}</td>
                      <td className="py-3 px-3 font-mono font-bold text-amber-500">{h.poCodigo}</td>
                      <td className="py-3 px-3 font-semibold text-foreground">{h.itemNome}</td>
                      <td className="py-3 px-3 text-muted-foreground">{h.fornecedorNome}</td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-foreground">
                        {h.quantidade} {h.unidade}
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-emerald-400 font-bold">
                        R$ {h.precoUnitario.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-muted-foreground">
                        R$ {h.frete.toLocaleString("pt-BR")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      )}

      {/* MODAL 1: NOVA SOLICITAÇÃO DE COMPRA */}
      <Dialog open={isNewSolicitacaoOpen} onOpenChange={setIsNewSolicitacaoOpen}>
        <DialogContent className="max-w-md rounded-2xl border-border/80 bg-card/95 backdrop-blur-xl">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-bold">
              Nova Solicitação de Compra
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Cadastre um item de material ou acabamento necessário para a obra.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateSolicitacao} className="space-y-3 pt-2 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-muted-foreground">Item / Especificação</label>
              <Input
                placeholder="Ex: Porcelanato 120x120 Calacatta Polido"
                value={solicitacaoForm.item}
                onChange={(e) => setSolicitacaoForm({ ...solicitacaoForm, item: e.target.value })}
                className="h-9 rounded-xl bg-muted/20"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Quantidade</label>
                <Input
                  type="number"
                  placeholder="Ex: 220"
                  value={solicitacaoForm.quantidade}
                  onChange={(e) =>
                    setSolicitacaoForm({ ...solicitacaoForm, quantidade: e.target.value })
                  }
                  className="h-9 rounded-xl bg-muted/20 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Unidade</label>
                <select
                  value={solicitacaoForm.unidade}
                  onChange={(e) =>
                    setSolicitacaoForm({ ...solicitacaoForm, unidade: e.target.value })
                  }
                  className="w-full h-9 rounded-xl bg-muted/20 border border-border/50 px-2 text-foreground font-medium"
                >
                  <option value="m²">m²</option>
                  <option value="un">un</option>
                  <option value="sacos 20kg">sacos 20kg</option>
                  <option value="galões">galões</option>
                  <option value="metros">metros</option>
                  <option value="lote">lote</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Categoria</label>
                <select
                  value={solicitacaoForm.categoria}
                  onChange={(e) =>
                    setSolicitacaoForm({ ...solicitacaoForm, categoria: e.target.value })
                  }
                  className="w-full h-9 rounded-xl bg-muted/20 border border-border/50 px-2 text-foreground font-medium"
                >
                  <option value="Revestimentos">Revestimentos</option>
                  <option value="Insumos Basicos">Insumos Básicos</option>
                  <option value="Louças & Metais">Louças & Metais</option>
                  <option value="Iluminação">Iluminação</option>
                  <option value="Esquadrias & Vidros">Esquadrias & Vidros</option>
                  <option value="Marcenaria">Marcenaria</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Prioridade</label>
                <select
                  value={solicitacaoForm.prioridade}
                  onChange={(e) =>
                    setSolicitacaoForm({
                      ...solicitacaoForm,
                      prioridade: e.target.value as "Urgente" | "Alta" | "Normal",
                    })
                  }
                  className="w-full h-9 rounded-xl bg-muted/20 border border-border/50 px-2 text-foreground font-medium"
                >
                  <option value="Normal">Normal</option>
                  <option value="Alta">Alta</option>
                  <option value="Urgente">Urgente</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-muted-foreground">Ambiente da Obra</label>
              <Input
                placeholder="Ex: Living / Sala Integrada"
                value={solicitacaoForm.ambiente}
                onChange={(e) =>
                  setSolicitacaoForm({ ...solicitacaoForm, ambiente: e.target.value })
                }
                className="h-9 rounded-xl bg-muted/20"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsNewSolicitacaoOpen(false)}
                className="h-9 text-xs rounded-xl"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                className="h-9 text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl"
              >
                Registrar Solicitação
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* MODAL 2: ANEXAR PROPOSTA DE FORNECEDOR */}
      <Dialog open={isNewPropostaOpen} onOpenChange={setIsNewPropostaOpen}>
        <DialogContent className="max-w-md rounded-2xl border-border/80 bg-card/95 backdrop-blur-xl">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-bold">
              Anexar Proposta de Fornecedor
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Anexe uma cotação recebida para o comparativo de preços e prazos.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateProposta} className="space-y-3 pt-2 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-muted-foreground">Nome do Fornecedor</label>
              <Input
                placeholder="Ex: Portobello S.A. Direct"
                value={propostaForm.fornecedorNome}
                onChange={(e) =>
                  setPropostaForm({ ...propostaForm, fornecedorNome: e.target.value })
                }
                className="h-9 rounded-xl bg-muted/20"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Preço Unitário (R$)</label>
                <Input
                  type="number"
                  placeholder="Ex: 220"
                  value={propostaForm.precoUnitario}
                  onChange={(e) =>
                    setPropostaForm({ ...propostaForm, precoUnitario: e.target.value })
                  }
                  className="h-9 rounded-xl bg-muted/20 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Frete (R$)</label>
                <Input
                  type="number"
                  placeholder="Ex: 1200"
                  value={propostaForm.freteValor}
                  onChange={(e) => setPropostaForm({ ...propostaForm, freteValor: e.target.value })}
                  className="h-9 rounded-xl bg-muted/20 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Tipo de Frete</label>
                <select
                  value={propostaForm.tipoFrete}
                  onChange={(e) =>
                    setPropostaForm({
                      ...propostaForm,
                      tipoFrete: e.target.value as "CIF (Incluso)" | "FOB (A Pagar)",
                    })
                  }
                  className="w-full h-9 rounded-xl bg-muted/20 border border-border/50 px-2 text-foreground font-medium"
                >
                  <option value="CIF (Incluso)">CIF (Incluso no Preço)</option>
                  <option value="FOB (A Pagar)">FOB (Frete por Conta)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">
                  Prazo de Entrega (Dias)
                </label>
                <Input
                  type="number"
                  placeholder="Ex: 5"
                  value={propostaForm.prazoDias}
                  onChange={(e) => setPropostaForm({ ...propostaForm, prazoDias: e.target.value })}
                  className="h-9 rounded-xl bg-muted/20 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Garantia (Meses)</label>
                <Input
                  type="number"
                  placeholder="Ex: 60"
                  value={propostaForm.garantiaMeses}
                  onChange={(e) =>
                    setPropostaForm({ ...propostaForm, garantiaMeses: e.target.value })
                  }
                  className="h-9 rounded-xl bg-muted/20 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Nota / Rating (1-5)</label>
                <Input
                  type="number"
                  step="0.1"
                  placeholder="Ex: 4.8"
                  value={propostaForm.fornecedorRating}
                  onChange={(e) =>
                    setPropostaForm({ ...propostaForm, fornecedorRating: e.target.value })
                  }
                  className="h-9 rounded-xl bg-muted/20 font-mono"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-muted-foreground">Condição de Pagamento</label>
              <Input
                placeholder="Ex: 28 / 56 dias no boleto bancário"
                value={propostaForm.condicaoPagamento}
                onChange={(e) =>
                  setPropostaForm({ ...propostaForm, condicaoPagamento: e.target.value })
                }
                className="h-9 rounded-xl bg-muted/20"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsNewPropostaOpen(false)}
                className="h-9 text-xs rounded-xl"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                className="h-9 text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl"
              >
                Salvar Proposta
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* MODAL 3: ENTRADA MANUAL NO ESTOQUE */}
      <Dialog open={isNewEstoqueOpen} onOpenChange={setIsNewEstoqueOpen}>
        <DialogContent className="max-w-md rounded-2xl border-border/80 bg-card/95 backdrop-blur-xl">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-bold">
              Entrada Manual de Estoque
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Cadastre ou ajuste manualmente o saldo de um insumo no canteiro.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateEstoqueItem} className="space-y-3 pt-2 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-muted-foreground">
                Nome do Material / Insumo
              </label>
              <Input
                placeholder="Ex: Argamassa AC-III Quartzolit"
                value={estoqueForm.nome}
                onChange={(e) => setEstoqueForm({ ...estoqueForm, nome: e.target.value })}
                className="h-9 rounded-xl bg-muted/20"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Quantidade</label>
                <Input
                  type="number"
                  placeholder="Ex: 50"
                  value={estoqueForm.quantidade}
                  onChange={(e) => setEstoqueForm({ ...estoqueForm, quantidade: e.target.value })}
                  className="h-9 rounded-xl bg-muted/20 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Unidade</label>
                <Input
                  placeholder="Ex: sacos 20kg"
                  value={estoqueForm.unidade}
                  onChange={(e) => setEstoqueForm({ ...estoqueForm, unidade: e.target.value })}
                  className="h-9 rounded-xl bg-muted/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Estoque Mínimo Alerta</label>
                <Input
                  type="number"
                  placeholder="Ex: 10"
                  value={estoqueForm.estoqueMinimo}
                  onChange={(e) =>
                    setEstoqueForm({ ...estoqueForm, estoqueMinimo: e.target.value })
                  }
                  className="h-9 rounded-xl bg-muted/20 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Local no Canteiro</label>
                <Input
                  placeholder="Ex: Almoxarifado Central"
                  value={estoqueForm.localizacao}
                  onChange={(e) => setEstoqueForm({ ...estoqueForm, localizacao: e.target.value })}
                  className="h-9 rounded-xl bg-muted/20"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsNewEstoqueOpen(false)}
                className="h-9 text-xs rounded-xl"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                className="h-9 text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl"
              >
                Adicionar ao Estoque
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </PageShell>
  );
}
