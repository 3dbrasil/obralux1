import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { GlassCard, PageShell } from "@/components/page-shell";
import { KpiCard } from "@/components/design-system/kpi-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  Zap,
  Droplets,
  Layers,
  Lightbulb,
  Cpu,
  Network,
  Wifi,
  Video,
  Sun,
  Wind,
  Package,
  Camera,
  CheckSquare,
  Building2,
  FileText,
  Activity,
  DollarSign,
  ShieldCheck,
  Plus,
  Search,
  CheckCircle2,
  AlertTriangle,
  Clock,
  XCircle,
  Download,
  ExternalLink,
  Phone,
  Mail,
  FileCode,
  Box,
  Maximize2,
  Calendar,
  Check,
  X,
  RotateCcw,
  Sparkles,
  ChevronRight,
  TrendingUp,
  Award,
  PenTool,
} from "lucide-react";

export const Route = createFileRoute("/modulos")({
  head: () => ({
    meta: [
      { title: "Módulos Específicos de Engenharia · Obralux SaaS" },
      {
        name: "description",
        content:
          "Gerenciamento especializado das 10 disciplinas técnicas: Elétrica, Hidráulica, Gesso, Iluminação, Automação, Rede, Internet, CFTV, Energia Solar e Ar Condicionado.",
      },
    ],
  }),
  component: ModulosEspecificosPage,
});

// TYPES FOR THE 10 MODULES
export type ModuleId =
  | "eletrica"
  | "hidraulica"
  | "gesso"
  | "iluminacao"
  | "automacao"
  | "rede"
  | "internet"
  | "cftv"
  | "solar"
  | "climatizacao";

export type TabId =
  | "materiais"
  | "fotos"
  | "checklist"
  | "fornecedor"
  | "projeto"
  | "status"
  | "custos"
  | "garantias";

export interface MaterialItem {
  id: string;
  codigo: string;
  nome: string;
  quantidade: number;
  unidade: string;
  valorUnitario: number;
  status: "Comprado" | "Em Cotação" | "Instalado" | "Pendente";
}

export interface PhotoRecord {
  id: string;
  url: string;
  titulo: string;
  categoria: string;
  data: string;
  inspetor: string;
}

export interface ChecklistItem {
  id: string;
  item: string;
  normaRef: string;
  status: "Conforme" | "Não Conforme" | "Em Andamento";
  responsavel: string;
  dataVerificacao: string;
}

export interface FornecedorInfo {
  empresa: string;
  cnpj: string;
  responsavel: string;
  telefone: string;
  email: string;
  avaliacao: number;
  valorContrato: number;
  escopo: string;
  statusContrato: string;
}

export interface ProjetoInfo {
  codigoPrancha: string;
  titulo: string;
  formato: "PDF" | "DWG" | "IFC";
  versao: string;
  responsavelTecnico: string;
  crea: string;
  urlPreview: string;
  dataAprovacao: string;
}

export interface StatusFase {
  nome: string;
  progresso: number;
  status: "Concluído" | "Em Andamento" | "Pendente";
}

export interface StatusInfo {
  progressoGeral: number;
  faseAtual: string;
  fases: StatusFase[];
  proximaEtapa: string;
}

export interface CustoCategoria {
  categoria: string;
  orcado: number;
  executado: number;
}

export interface CustosInfo {
  orcadoTotal: number;
  executadoTotal: number;
  desvio: number;
  categorias: CustoCategoria[];
}

export interface GarantiaInfo {
  anos: number;
  titulo: string;
  emissor: string;
  inicio: string;
  vencimento: string;
  cobertura: string[];
  status: "Ativa" | "Em Homologação" | "Expirada";
  termoPdfUrl: string;
}

export interface SpecificModule {
  id: ModuleId;
  nome: string;
  icon: React.ElementType;
  corText: string;
  corBg: string;
  corBorder: string;
  descricao: string;
  materiais: MaterialItem[];
  fotos: PhotoRecord[];
  checklist: ChecklistItem[];
  fornecedor: FornecedorInfo;
  projeto: ProjetoInfo;
  status: StatusInfo;
  custos: CustosInfo;
  garantias: GarantiaInfo;
}

// COMPLETE DATA FOR ALL 10 MODULES
const MODULES_DATA: SpecificModule[] = [
  {
    id: "eletrica",
    nome: "Elétrica",
    icon: Zap,
    corText: "text-amber-400",
    corBg: "bg-amber-500/10",
    corBorder: "border-amber-500/30",
    descricao:
      "Infraestrutura trifásica 220V/380V, quadros de distribuição QG-01, eletrodutos e DR Schneider",
    materiais: [
      {
        id: "m1",
        codigo: "ELE-01",
        nome: "Cabo Flexível SIL 6.0mm² Anti-chama Azul",
        quantidade: 300,
        unidade: "metros",
        valorUnitario: 8.5,
        status: "Instalado",
      },
      {
        id: "m2",
        codigo: "ELE-02",
        nome: "Disjuntor Bipolar Schneider 32A NBR 60898",
        quantidade: 18,
        unidade: "unid",
        valorUnitario: 45.0,
        status: "Instalado",
      },
      {
        id: "m3",
        codigo: "ELE-03",
        nome: "Dispositivo DR Residual Schneider 4P 63A",
        quantidade: 4,
        unidade: "unid",
        valorUnitario: 220.0,
        status: "Comprado",
      },
      {
        id: "m4",
        codigo: "ELE-04",
        nome: "Wallbox Carregador EV Volvo 11kW 32A",
        quantidade: 1,
        unidade: "unid",
        valorUnitario: 6500.0,
        status: "Comprado",
      },
      {
        id: "m5",
        codigo: "ELE-05",
        nome: 'Eletroduto Corrugado Reforçado Tigre 3/4"',
        quantidade: 120,
        unidade: "metros",
        valorUnitario: 4.2,
        status: "Instalado",
      },
    ],
    fotos: [
      {
        id: "f1",
        url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1200&auto=format&fit=crop&q=80",
        titulo: "Montagem do Quadro QG-01 Trifásico com Barramento",
        categoria: "Passagem & Quadros",
        data: "2026-07-20",
        inspetor: "Eng. Ricardo Maia",
      },
      {
        id: "f2",
        url: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1200&auto=format&fit=crop&q=80",
        titulo: "Passagem de Cabos nos Eletrodutos do Térreo",
        categoria: "Infraestrutura",
        data: "2026-07-15",
        inspetor: "Técnico Silva",
      },
    ],
    checklist: [
      {
        id: "c1",
        item: "Medição de isolamento dos condutores principais (Megômetro)",
        normaRef: "NBR 5410",
        status: "Conforme",
        responsavel: "Eng. Eletricista Viana",
        dataVerificacao: "2026-07-22",
      },
      {
        id: "c2",
        item: "Aterramento e equipotencialização com haste copperweld",
        normaRef: "NBR 5410 Item 6.4",
        status: "Conforme",
        responsavel: "Mestre Reinaldo",
        dataVerificacao: "2026-07-20",
      },
      {
        id: "c3",
        item: "Testes de atuação dos dispositivos DR em todos os circuitos úmidos",
        normaRef: "NBR 5410 Item 5.1.3",
        status: "Em Andamento",
        responsavel: "Eng. Eletricista Viana",
        dataVerificacao: "2026-07-25",
      },
      {
        id: "c4",
        item: "Identificação anilhado de cabos e etiquetagem dos barramentos",
        normaRef: "NBR 5410 Item 6.1",
        status: "Conforme",
        responsavel: "Eletricista Marcio",
        dataVerificacao: "2026-07-24",
      },
    ],
    fornecedor: {
      empresa: "EletroViana Engenharia & Instalações Ltd",
      cnpj: "18.390.112/0001-88",
      responsavel: "Eng. Marcos Viana",
      telefone: "(11) 98765-4321",
      email: "viana@eletroviana.com.br",
      avaliacao: 4.9,
      valorContrato: 48500.0,
      escopo: "Fornecimento de Mão de Obra Especializada, Passagem de Cabos e Montagem de Quadros",
      statusContrato: "Ativo - 85% Executado",
    },
    projeto: {
      codigoPrancha: "ELE-TRIF-001",
      titulo: "Diagrama Unifilar & Quadro de Carga Trifásica 220V/380V",
      formato: "PDF",
      versao: "v2.0",
      responsavelTecnico: "Eng. Marcos Viana",
      crea: "CREA-SP 4099821",
      urlPreview:
        "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1200&auto=format&fit=crop&q=80",
      dataAprovacao: "2026-07-10",
    },
    status: {
      progressoGeral: 85,
      faseAtual: "Instalação de Tomadas e Testes de Carga",
      fases: [
        { nome: "Infraestrutura de Eletrodutos", progresso: 100, status: "Concluído" },
        { nome: "Passagem de Fiação e Cabos", progresso: 100, status: "Concluído" },
        { nome: "Montagem de Quadros de Carga", progresso: 90, status: "Em Andamento" },
        { nome: "Instalação de Espelhos e Tomadas", progresso: 60, status: "Em Andamento" },
        { nome: "Comissionamento e Testes", progresso: 30, status: "Em Andamento" },
      ],
      proximaEtapa: "Homologação do carregador Wallbox e medição térmica de barramento",
    },
    custos: {
      orcadoTotal: 52000.0,
      executadoTotal: 48500.0,
      desvio: -3500.0,
      categorias: [
        { categoria: "Fiação e Condutores", orcado: 18000, executado: 17200 },
        { categoria: "Disjuntores & DRs", orcado: 9000, executado: 8800 },
        { categoria: "Quadros & Barramentos", orcado: 7000, executado: 6800 },
        { categoria: "Mão de Obra Especializada", orcado: 18000, executado: 15700 },
      ],
    },
    garantias: {
      anos: 5,
      titulo: "Garantia Integral da Instalação Elétrica & Quadros",
      emissor: "EletroViana Engenharia Ltd",
      inicio: "2026-08-01",
      vencimento: "2031-08-01",
      cobertura: [
        "Aperto mecânico e rebitagem de barramentos",
        "Substituição sem custo de disjuntores e DRs em caso de defeito de fábrica",
        "Atendimento em até 12 horas para emergências em quadros de distribuição",
        "Laudo de termografia anual sem custo adicional nos 2 primeiros anos",
      ],
      status: "Ativa",
      termoPdfUrl: "#",
    },
  },
  {
    id: "hidraulica",
    nome: "Hidráulica",
    icon: Droplets,
    corText: "text-cyan-400",
    corBg: "bg-cyan-500/10",
    corBorder: "border-cyan-500/30",
    descricao: "Rede de água fria/quente em PPR Aquatherm, esgoto estanque e pressurizador Rinnai",
    materiais: [
      {
        id: "hm1",
        codigo: "HID-01",
        nome: "Tubo PPR Aquatherm Tigre 28mm Água Quente",
        quantidade: 80,
        unidade: "barras",
        valorUnitario: 38.0,
        status: "Instalado",
      },
      {
        id: "hm2",
        codigo: "HID-02",
        nome: "Termofusora Digital 800W para PPR",
        quantidade: 1,
        unidade: "unid",
        valorUnitario: 450.0,
        status: "Comprado",
      },
      {
        id: "hm3",
        codigo: "HID-03",
        nome: "Pressurizador Inverter Rinnai RPK 35",
        quantidade: 1,
        unidade: "unid",
        valorUnitario: 4800.0,
        status: "Instalado",
      },
      {
        id: "hm4",
        codigo: "HID-04",
        nome: "Caixa de Esgoto e Gordura Inox Tigre 100L",
        quantidade: 2,
        unidade: "unid",
        valorUnitario: 620.0,
        status: "Instalado",
      },
    ],
    fotos: [
      {
        id: "hf1",
        url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1200&auto=format&fit=crop&q=80",
        titulo: "Instalação da Redes PPR Aquatherm no Barrilete",
        categoria: "Água Quente",
        data: "2026-07-18",
        inspetor: "Eng. Ricardo Maia",
      },
    ],
    checklist: [
      {
        id: "hc1",
        item: "Teste hidrostático de estanqueidade a 10 bar por 4 horas",
        normaRef: "NBR 5626",
        status: "Conforme",
        responsavel: "Projetista Mario",
        dataVerificacao: "2026-07-19",
      },
      {
        id: "hc2",
        item: "Inclinação mínima de 1% nos ramais de esgoto sanitário",
        normaRef: "NBR 8160",
        status: "Conforme",
        responsavel: "Mestre Reinaldo",
        dataVerificacao: "2026-07-17",
      },
    ],
    fornecedor: {
      empresa: "HidroPro Soluções Sanitárias",
      cnpj: "22.401.998/0001-44",
      responsavel: "Eng. Mario Hidráulico",
      telefone: "(11) 97654-3210",
      email: "contato@hidropro.com.br",
      avaliacao: 4.8,
      valorContrato: 36200.0,
      escopo: "Execução da rede predial de água fria, água quente, esgoto e pluvial",
      statusContrato: "Ativo - 90% Executado",
    },
    projeto: {
      codigoPrancha: "HID-AGUA-003",
      titulo: "Planta de Distribuição de Água Quente/Fria & Barrilete",
      formato: "DWG",
      versao: "v1.8",
      responsavelTecnico: "Eng. Ricardo Maia",
      crea: "CREA-SP 5069812",
      urlPreview:
        "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1200&auto=format&fit=crop&q=80",
      dataAprovacao: "2026-07-12",
    },
    status: {
      progressoGeral: 90,
      faseAtual: "Instalação do Pressurizador e Válvulas",
      fases: [
        { nome: "Infraestrutura de Tubulações em Laje", progresso: 100, status: "Concluído" },
        { nome: "Termofusão de Tubos PPR Água Quente", progresso: 100, status: "Concluído" },
        { nome: "Testes de Estanqueidade e Pressão", progresso: 100, status: "Concluído" },
        { nome: "Montagem de Louças e Metais Sanitários", progresso: 60, status: "Em Andamento" },
      ],
      proximaEtapa: "Conexão final do aquecedor solar a gás e teste de temperatura nas duchas",
    },
    custos: {
      orcadoTotal: 38000.0,
      executadoTotal: 36200.0,
      desvio: -1800.0,
      categorias: [
        { categoria: "Tubos PPR e Conexões", orcado: 12000, executado: 11500 },
        { categoria: "Bombas e Pressurizadores", orcado: 6000, executado: 5800 },
        { categoria: "Esgoto e Drenagem", orcado: 5000, executado: 4900 },
        { categoria: "Mão de Obra Especializada", orcado: 15000, executado: 14000 },
      ],
    },
    garantias: {
      anos: 5,
      titulo: "Garantia de Tubulações, Conexões PPR e Vedação",
      emissor: "HidroPro Soluções Sanitárias",
      inicio: "2026-08-01",
      vencimento: "2031-08-01",
      cobertura: [
        "Estanqueidade total contra vazamentos de PPR e PVC",
        "Manutenção de valvulagem e registros de pressão",
        "Seguro contra danos hídricos decorrentes de falhas na instalação",
      ],
      status: "Ativa",
      termoPdfUrl: "#",
    },
  },
  {
    id: "gesso",
    nome: "Gesso & Drywall",
    icon: Layers,
    corText: "text-slate-200",
    corBg: "bg-slate-500/10",
    corBorder: "border-slate-500/30",
    descricao:
      "Forro acoplado em drywall ST/RU, sancas iluminadas, cortineiros e isolamento acústico",
    materiais: [
      {
        id: "gm1",
        codigo: "GES-01",
        nome: "Chapa Drywall Placo ST 12.5mm 1.20x2.40m",
        quantidade: 140,
        unidade: "placas",
        valorUnitario: 42.0,
        status: "Instalado",
      },
      {
        id: "gm2",
        codigo: "GES-02",
        nome: "Perfil F530 Galvanizado Placo 3m",
        quantidade: 220,
        unidade: "barras",
        valorUnitario: 14.5,
        status: "Instalado",
      },
      {
        id: "gm3",
        codigo: "GES-03",
        nome: "Lã de Rocha Acústica 50mm Isover 32kg/m³",
        quantidade: 85,
        unidade: "m²",
        valorUnitario: 32.0,
        status: "Instalado",
      },
    ],
    fotos: [
      {
        id: "gf1",
        url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&auto=format&fit=crop&q=80",
        titulo: "Estruturação dos Perfis Galvanizados F530 no Living",
        categoria: "Estruturação",
        data: "2026-07-14",
        inspetor: "Mestre Reinaldo",
      },
    ],
    checklist: [
      {
        id: "gc1",
        item: "Nivelamento a laser do plano do forro (tolerância max 2mm)",
        normaRef: "NBR 15758",
        status: "Conforme",
        responsavel: "Eng. Ricardo Maia",
        dataVerificacao: "2026-07-16",
      },
      {
        id: "gc2",
        item: "Aplicação de fita de junta de papel microperfurado e massa de tratamento",
        normaRef: "NBR 15758-2",
        status: "Conforme",
        responsavel: "Gesseiro Toninho",
        dataVerificacao: "2026-07-21",
      },
    ],
    fornecedor: {
      empresa: "Gesso & Arte Drywall Design",
      cnpj: "09.123.456/0001-99",
      responsavel: "Antônio Mestre Gesseiro",
      telefone: "(11) 98111-2233",
      email: "toninho@gessoarte.com.br",
      avaliacao: 4.9,
      valorContrato: 28400.0,
      escopo: "Execução de forros, cortineiros embutidos, sancas rasgo de luz e nichos de gesso",
      statusContrato: "Ativo - 95% Executado",
    },
    projeto: {
      codigoPrancha: "GES-FORRO-001",
      titulo: "Planta de Forro de Gesso, Paginação de Chapas & Cortineiros",
      formato: "PDF",
      versao: "v3.1",
      responsavelTecnico: "Arq. Juliana Silva",
      crea: "CAU-SP A5069",
      urlPreview:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&auto=format&fit=crop&q=80",
      dataAprovacao: "2026-07-08",
    },
    status: {
      progressoGeral: 95,
      faseAtual: "Lixamento Final e Pintura de Fundo Primário",
      fases: [
        { nome: "Fixação de Tirantes e Perfis F530", progresso: 100, status: "Concluído" },
        { nome: "Colocação de Lã de Rocha Acústica", progresso: 100, status: "Concluído" },
        { nome: "Chapeamento com Drywall ST e RU", progresso: 100, status: "Concluído" },
        { nome: "Tratamento de Juntas e Massa", progresso: 90, status: "Em Andamento" },
      ],
      proximaEtapa: "Abertura dos nichos das luminárias no spotter após gabarito da iluminação",
    },
    custos: {
      orcadoTotal: 30000.0,
      executadoTotal: 28400.0,
      desvio: -1600.0,
      categorias: [
        { categoria: "Chapas Drywall e Perfis", orcado: 11000, executado: 10500 },
        { categoria: "Lã de Rocha Acústica", orcado: 3500, executado: 3200 },
        { categoria: "Mão de Obra de Gesseiro", orcado: 15500, executado: 14700 },
      ],
    },
    garantias: {
      anos: 3,
      titulo: "Garantia Estrutural contra Fissuras e Flambagem de Forro",
      emissor: "Gesso & Arte Drywall Design",
      inicio: "2026-08-01",
      vencimento: "2029-08-01",
      cobertura: [
        "Reparo sem custos de microfissuras em juntas de chapas",
        "Verificação periódica dos tirantes de sustentação",
      ],
      status: "Ativa",
      termoPdfUrl: "#",
    },
  },
  {
    id: "iluminacao",
    nome: "Iluminação",
    icon: Lightbulb,
    corText: "text-amber-300",
    corBg: "bg-amber-400/10",
    corBorder: "border-amber-400/30",
    descricao:
      "Luminotécnico com perfil de LED embutido 2700K Warm, dicroicas No-Glare e pendentes",
    materiais: [
      {
        id: "im1",
        codigo: "ILU-01",
        nome: "Perfil de Alumínio Embutir LED Stella 24W/m 2700K",
        quantidade: 45,
        unidade: "metros",
        valorUnitario: 140.0,
        status: "Instalado",
      },
      {
        id: "im2",
        codigo: "ILU-02",
        nome: "Fonte Driver Slim Dimerizável 200W 12V Stella",
        quantidade: 8,
        unidade: "unid",
        valorUnitario: 185.0,
        status: "Instalado",
      },
      {
        id: "im3",
        codigo: "ILU-03",
        nome: "Spot Dicroica Recuado No-Glare 7W IRC97 2700K",
        quantidade: 62,
        unidade: "unid",
        valorUnitario: 58.0,
        status: "Comprado",
      },
      {
        id: "im4",
        codigo: "ILU-04",
        nome: "Pendente Design Bossa em Vidro Soprado D40cm",
        quantidade: 1,
        unidade: "unid",
        valorUnitario: 3800.0,
        status: "Comprado",
      },
    ],
    fotos: [
      {
        id: "if1",
        url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&auto=format&fit=crop&q=80",
        titulo: "Ajuste e Teste do Perfil de LED 2700K na Sanca do Living",
        categoria: "Cenas de Luz",
        data: "2026-07-22",
        inspetor: "Arq. Juliana Silva",
      },
    ],
    checklist: [
      {
        id: "ic1",
        item: "Verificação da temperatura de cor uniforme 2700K Warm sem desvio",
        normaRef: "NBR 8995-1",
        status: "Conforme",
        responsavel: "Arq. Juliana Silva",
        dataVerificacao: "2026-07-23",
      },
      {
        id: "ic2",
        item: "Teste de dimerização continua de 1% a 100% sem efeito flicker",
        normaRef: "Projetista Lumini",
        status: "Conforme",
        responsavel: "Eng. Carlos Lutron",
        dataVerificacao: "2026-07-24",
      },
    ],
    fornecedor: {
      empresa: "Lumini Design Studio Light",
      cnpj: "14.882.109/0001-52",
      responsavel: "Designer Patricia Lumini",
      telefone: "(11) 99888-7766",
      email: "contato@luminidesign.com.br",
      avaliacao: 5.0,
      valorContrato: 42100.0,
      escopo: "Fornecimento e instalação de luminárias, fitas LED IRC97 e fontes slim dimerizáveis",
      statusContrato: "Ativo - 80% Executado",
    },
    projeto: {
      codigoPrancha: "ILUM-LUMI-001",
      titulo: "Luminotécnico com Cenas, Dimmers, Perfis de LED e Pendentes",
      formato: "PDF",
      versao: "v3.0",
      responsavelTecnico: "Arq. Juliana Silva",
      crea: "CREA-SP 5069812",
      urlPreview:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&auto=format&fit=crop&q=80",
      dataAprovacao: "2026-07-15",
    },
    status: {
      progressoGeral: 80,
      faseAtual: "Instalação dos Spots No-Glare e Pendentes",
      fases: [
        { nome: "Abertura dos Nichos no Gesso", progresso: 100, status: "Concluído" },
        { nome: "Fixação e Solda de Fontes Dimerizáveis", progresso: 100, status: "Concluído" },
        { nome: "Instalação de Perfis de LED Embutidos", progresso: 90, status: "Em Andamento" },
        { nome: "Fixação dos Pendentes da Ilha e Jantar", progresso: 30, status: "Pendente" },
      ],
      proximaEtapa: "Programação das cenas de iluminação no módulo de automação",
    },
    custos: {
      orcadoTotal: 45000.0,
      executadoTotal: 42100.0,
      desvio: -2900.0,
      categorias: [
        { categoria: "Perfis e Fitas LED 2700K", orcado: 12000, executado: 11200 },
        { categoria: "Spots Recuados IRC97", orcado: 8000, executado: 7600 },
        { categoria: "Pendentes e Lustres", orcado: 15000, executado: 14500 },
        { categoria: "Instalação e Ajuste Fino", orcado: 10000, executado: 8800 },
      ],
    },
    garantias: {
      anos: 5,
      titulo: "Garantia Stella & Lumini em Fontes, LEDs e Luminárias",
      emissor: "Lumini Design Studio",
      inicio: "2026-08-01",
      vencimento: "2031-08-01",
      cobertura: [
        "Garantia de 5 anos contra queima de módulos de fita LED",
        "Substituição imediata de drivers slim dimerizáveis",
      ],
      status: "Ativa",
      termoPdfUrl: "#",
    },
  },
  {
    id: "automacao",
    nome: "Automação Smart",
    icon: Cpu,
    corText: "text-purple-400",
    corBg: "bg-purple-500/10",
    corBorder: "border-purple-500/30",
    descricao: "Central Lutron HomeWorks QSX, keypads gravadas, Control4 e sonorização multizona",
    materiais: [
      {
        id: "am1",
        codigo: "AUT-01",
        nome: "Processador Lutron HomeWorks QSX Processor",
        quantidade: 1,
        unidade: "unid",
        valorUnitario: 18500.0,
        status: "Instalado",
      },
      {
        id: "am2",
        codigo: "AUT-02",
        nome: "Keypad Metalico Gravado Lutron Palladiom 4-Botões",
        quantidade: 12,
        unidade: "unid",
        valorUnitario: 2400.0,
        status: "Comprado",
      },
      {
        id: "am3",
        codigo: "AUT-03",
        nome: "Amplificador Multizona Control4 Triad 8-Zone",
        quantidade: 1,
        unidade: "unid",
        valorUnitario: 14200.0,
        status: "Instalado",
      },
    ],
    fotos: [
      {
        id: "af1",
        url: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&auto=format&fit=crop&q=80",
        titulo: "Rack Central de Automação Lutron e Control4 Configurado",
        categoria: "Central Automation",
        data: "2026-07-24",
        inspetor: "Eng. Carlos Lutron",
      },
    ],
    checklist: [
      {
        id: "ac1",
        item: "Comunicação RS-485 via cabo blindado Lutron QS",
        normaRef: "Lutron Standard",
        status: "Conforme",
        responsavel: "Eng. Carlos Lutron",
        dataVerificacao: "2026-07-23",
      },
    ],
    fornecedor: {
      empresa: "Sistemas Smart Home Lutron & Control4",
      cnpj: "31.902.118/0001-02",
      responsavel: "Eng. Carlos Lutron",
      telefone: "(11) 99112-2334",
      email: "carlos@smarthome.com.br",
      avaliacao: 5.0,
      valorContrato: 68000.0,
      escopo:
        "Automação de Iluminação Lutron, Cortinas Motorizadas, Som Multizona e Cenas de Entrada",
      statusContrato: "Ativo - 75% Executado",
    },
    projeto: {
      codigoPrancha: "AUT-LUTRON-001",
      titulo: "Mapeamento de Módulos de Automação & Controladores Lutron",
      formato: "PDF",
      versao: "v2.1",
      responsavelTecnico: "Eng. Carlos Lutron",
      crea: "CREA-SP 8812340",
      urlPreview:
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&auto=format&fit=crop&q=80",
      dataAprovacao: "2026-07-18",
    },
    status: {
      progressoGeral: 75,
      faseAtual: "Gravação das Cenas nos Keypads e Integração Siri/Alexa",
      fases: [
        { nome: "Cabeamento QS Blindado e Caixas Módulo", progresso: 100, status: "Concluído" },
        { nome: "Montagem do Rack de Processamento Lutron", progresso: 100, status: "Concluído" },
        { nome: "Instalação dos Keypads Palladiom", progresso: 60, status: "Em Andamento" },
        { nome: "Programação do App Control4 OS3", progresso: 40, status: "Em Andamento" },
      ],
      proximaEtapa: "Teste do comando de voz e desligamento geral 'Modo Sair de Casa'",
    },
    custos: {
      orcadoTotal: 72000.0,
      executadoTotal: 68000.0,
      desvio: -4000.0,
      categorias: [
        { categoria: "Processador Lutron QSX", orcado: 20000, executado: 18500 },
        { categoria: "Keypads Palladiom", orcado: 30000, executado: 28800 },
        { categoria: "Amplificadores & Som", orcado: 15000, executado: 14200 },
        { categoria: "Programação e Setup OS3", orcado: 7000, executado: 6500 },
      ],
    },
    garantias: {
      anos: 5,
      titulo: "Garantia Estendida Lutron Platinum Partner",
      emissor: "Sistemas Smart Home Ltd",
      inicio: "2026-08-01",
      vencimento: "2031-08-01",
      cobertura: [
        "Suporte técnico com acesso remoto seguro em menos de 2h",
        "Substituição de placas de Keypads com desgaste prematuro de gravação",
      ],
      status: "Ativa",
      termoPdfUrl: "#",
    },
  },
  {
    id: "rede",
    nome: "Rede Estruturada",
    icon: Network,
    corText: "text-emerald-400",
    corBg: "bg-emerald-500/10",
    corBorder: "border-emerald-500/30",
    descricao:
      'Cabeamento estruturado CAT6A Furukawa, Rack 19" 24U, Patch Panels e certificação Fluke',
    materiais: [
      {
        id: "rm1",
        codigo: "RED-01",
        nome: "Cabo Furukawa GigaLan CAT6A 100% Cobre LSZH",
        quantidade: 600,
        unidade: "metros",
        valorUnitario: 9.8,
        status: "Instalado",
      },
      {
        id: "rm2",
        codigo: "RED-02",
        nome: 'Patch Panel Furukawa 24 Portas CAT6A 19"',
        quantidade: 2,
        unidade: "unid",
        valorUnitario: 680.0,
        status: "Instalado",
      },
      {
        id: "rm3",
        codigo: "RED-03",
        nome: "Rack de Piso Pivotante 24U Furukawa",
        quantidade: 1,
        unidade: "unid",
        valorUnitario: 3400.0,
        status: "Instalado",
      },
    ],
    fotos: [
      {
        id: "rf1",
        url: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=1200&auto=format&fit=crop&q=80",
        titulo: "Organização e Penteado de Cabos CAT6A no Rack 24U",
        categoria: "Rack Central",
        data: "2026-07-21",
        inspetor: "Eng. TI Gabriel",
      },
    ],
    checklist: [
      {
        id: "rc1",
        item: "Certificação de todos os pontos de rede com Fluke DSX-8000 (10 Gbps)",
        normaRef: "ANSI/TIA-568.2-D",
        status: "Conforme",
        responsavel: "Eng. TI Gabriel",
        dataVerificacao: "2026-07-22",
      },
    ],
    fornecedor: {
      empresa: "Tech Net Solutions Cabeamento",
      cnpj: "19.221.889/0001-33",
      responsavel: "Eng. Gabriel Telecom",
      telefone: "(11) 98877-6655",
      email: "gabriel@technet.com.br",
      avaliacao: 4.9,
      valorContrato: 18900.0,
      escopo: "Cabeamento estruturado CAT6A, Rack 24U, patch cord blindado e certificação Fluke",
      statusContrato: "Ativo - 95% Executado",
    },
    projeto: {
      codigoPrancha: "NET-FIBRA-001",
      titulo: "Infraestrutura de Rede Gigabit, Rack CAT6A e Pontos Wi-Fi 6",
      formato: "PDF",
      versao: "v1.2",
      responsavelTecnico: "Eng. TI Gabriel",
      crea: "CREA-SP 9921234",
      urlPreview:
        "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=1200&auto=format&fit=crop&q=80",
      dataAprovacao: "2026-07-10",
    },
    status: {
      progressoGeral: 95,
      faseAtual: "Emissão dos Relatórios de Certificação Fluke",
      fases: [
        { nome: "Lançamento de Cabos CAT6A nos Dutos", progresso: 100, status: "Concluído" },
        { nome: "Montagem e Crimpagem do Patch Panel", progresso: 100, status: "Concluído" },
        { nome: "Certificação Fluke DSX-8000", progresso: 90, status: "Em Andamento" },
      ],
      proximaEtapa: "Entrega dos laudos em PDF e rotulagem das tomadas RJ45",
    },
    custos: {
      orcadoTotal: 20000.0,
      executadoTotal: 18900.0,
      desvio: -1100.0,
      categorias: [
        { categoria: "Cabos e Conectores Furukawa", orcado: 8000, executado: 7600 },
        { categoria: "Rack 24U e Acessórios", orcado: 4500, executado: 4400 },
        { categoria: "Mão de Obra e Certificação", orcado: 7500, executado: 6900 },
      ],
    },
    garantias: {
      anos: 25,
      titulo: "Garantia de Fábrica Furukawa 25 Anos em Redes CAT6A",
      emissor: "Furukawa Electric & Tech Net",
      inicio: "2026-08-01",
      vencimento: "2051-08-01",
      cobertura: [
        "Garantia estendida de canal Furukawa de 25 anos contra degradação de sinal",
        "Suporte a conexões de até 10 Gigabits por segundo",
      ],
      status: "Ativa",
      termoPdfUrl: "#",
    },
  },
  {
    id: "internet",
    nome: "Internet & Telecom",
    icon: Wifi,
    corText: "text-teal-400",
    corBg: "bg-teal-500/10",
    corBorder: "border-teal-500/30",
    descricao:
      "Link redundante Fibra Dedicada + Starlink, 4x Access Points Ubiquiti UniFi U6 Long Range",
    materiais: [
      {
        id: "im1",
        codigo: "INT-01",
        nome: "Access Point Ubiquiti UniFi U6-LR Wi-Fi 6",
        quantidade: 4,
        unidade: "unid",
        valorUnitario: 1450.0,
        status: "Instalado",
      },
      {
        id: "im2",
        codigo: "INT-02",
        nome: "Switch PoE+ Ubiquiti UniFi Pro 24-Port 400W",
        quantidade: 1,
        unidade: "unid",
        valorUnitario: 4800.0,
        status: "Instalado",
      },
      {
        id: "im3",
        codigo: "INT-03",
        nome: "Roteador Gateway Ubiquiti UniFi Dream Machine SE",
        quantidade: 1,
        unidade: "unid",
        valorUnitario: 5200.0,
        status: "Instalado",
      },
    ],
    fotos: [
      {
        id: "if1",
        url: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=1200&auto=format&fit=crop&q=80",
        titulo: "Access Point UniFi U6-LR Fixado no Gesso do Living",
        categoria: "Wi-Fi 6",
        data: "2026-07-22",
        inspetor: "Eng. TI Gabriel",
      },
    ],
    checklist: [
      {
        id: "ic1",
        item: "Heatmap de cobertura Wi-Fi 6 garantindo >-60dBm em 100% da residência",
        normaRef: "UniFi Design Center",
        status: "Conforme",
        responsavel: "Eng. TI Gabriel",
        dataVerificacao: "2026-07-23",
      },
    ],
    fornecedor: {
      empresa: "Tech Net Telecom & Ubiquiti",
      cnpj: "19.221.889/0001-33",
      responsavel: "Eng. Gabriel Telecom",
      telefone: "(11) 98877-6655",
      email: "gabriel@technet.com.br",
      avaliacao: 4.9,
      valorContrato: 15800.0,
      escopo: "Fornecimento de roteador UDM-SE, switch PoE 24p e 4x Access Points Wi-Fi 6",
      statusContrato: "Ativo - 100% Executado",
    },
    projeto: {
      codigoPrancha: "NET-FIBRA-001",
      titulo: "Infraestrutura de Rede Gigabit, Rack CAT6A e Pontos Wi-Fi 6",
      formato: "PDF",
      versao: "v1.2",
      responsavelTecnico: "Eng. TI Gabriel",
      crea: "CREA-SP 9921234",
      urlPreview:
        "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=1200&auto=format&fit=crop&q=80",
      dataAprovacao: "2026-07-10",
    },
    status: {
      progressoGeral: 100,
      faseAtual: "Operação e Failover Redundante Ativo",
      fases: [
        { nome: "Passagem de Fibra Óptica Entrada", progresso: 100, status: "Concluído" },
        {
          nome: "Instalação da Dream Machine SE e Switch PoE",
          progresso: 100,
          status: "Concluído",
        },
        { nome: "Fixação e Mapeamento dos Access Points", progresso: 100, status: "Concluído" },
        { nome: "Configuração do Failover Starlink / Fibra", progresso: 100, status: "Concluído" },
      ],
      proximaEtapa: "Transferência de credenciais da rede de convidados e moradores",
    },
    custos: {
      orcadoTotal: 16500.0,
      executadoTotal: 15800.0,
      desvio: -700.0,
      categorias: [
        { categoria: "Equipamentos Ubiquiti UniFi", orcado: 13000, executado: 12500 },
        { categoria: "Configuração e Heatmap", orcado: 3500, executado: 3300 },
      ],
    },
    garantias: {
      anos: 2,
      titulo: "Garantia Oficial Ubiquiti em Equipamentos de Rede",
      emissor: "Ubiquiti Brasil / Tech Net",
      inicio: "2026-08-01",
      vencimento: "2028-08-01",
      cobertura: [
        "Troca expressa do Access Point em caso de falha de firmware ou hardware",
        "Atendimento remoto ilimitado para ajustes de SSID e QoS",
      ],
      status: "Ativa",
      termoPdfUrl: "#",
    },
  },
  {
    id: "cftv",
    nome: "CFTV & Segurança",
    icon: Video,
    corText: "text-rose-400",
    corBg: "bg-rose-500/10",
    corBorder: "border-rose-500/30",
    descricao:
      "Câmeras IP 4K Hikvision AcuSense, NVR 16 Canais com HD 8TB, IVA Inteligência Artificial",
    materiais: [
      {
        id: "cm1",
        codigo: "CFT-01",
        nome: "Câmera IP Dome Hikvision 4K 8MP AcuSense DarkFighter",
        quantidade: 8,
        unidade: "unid",
        valorUnitario: 1250.0,
        status: "Instalado",
      },
      {
        id: "cm2",
        codigo: "CFT-02",
        nome: "NVR Hikvision 16 Canais 4K PoE 4K-K2",
        quantidade: 1,
        unidade: "unid",
        valorUnitario: 3200.0,
        status: "Instalado",
      },
      {
        id: "cm3",
        codigo: "CFT-03",
        nome: "HD WD Purple Surveillance 8TB Sata 3",
        quantidade: 2,
        unidade: "unid",
        valorUnitario: 1400.0,
        status: "Instalado",
      },
    ],
    fotos: [
      {
        id: "cf1",
        url: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=1200&auto=format&fit=crop&q=80",
        titulo: "Instalação da Câmera 4K DarkFighter no Perímetro Externo",
        categoria: "Câmeras",
        data: "2026-07-23",
        inspetor: "Técnico Segurança",
      },
    ],
    checklist: [
      {
        id: "cc1",
        item: "Teste de detecção de intrusão e filtro de humanos/veículos AcuSense",
        normaRef: "Hikvision AI Standard",
        status: "Conforme",
        responsavel: "Eng. Ricardo Maia",
        dataVerificacao: "2026-07-24",
      },
    ],
    fornecedor: {
      empresa: "Shield Seg Segurança Eletrônica",
      cnpj: "25.109.882/0001-11",
      responsavel: "Técnico Fernando Shield",
      telefone: "(11) 97766-5544",
      email: "contato@shieldseg.com.br",
      avaliacao: 4.8,
      valorContrato: 16000.0,
      escopo:
        "CFTV 4K IP, alarme perimetral com barreira infravermelha e controle de acesso biométrico",
      statusContrato: "Ativo - 90% Executado",
    },
    projeto: {
      codigoPrancha: "SEC-CFTV-001",
      titulo: "Mapeamento de Ângulos de Câmeras IP, NVR e Alarme Perimetral",
      formato: "PDF",
      versao: "v2.0",
      responsavelTecnico: "Eng. Ricardo Maia",
      crea: "CREA-SP 5069812",
      urlPreview:
        "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=1200&auto=format&fit=crop&q=80",
      dataAprovacao: "2026-07-11",
    },
    status: {
      progressoGeral: 90,
      faseAtual: "Ajuste de Ângulos e Configuração do Aplicativo Hik-Connect",
      fases: [
        { nome: "Cabeamento PoE para Câmeras IP", progresso: 100, status: "Concluído" },
        { nome: "Fixação das Câmeras 4K no Perímetro", progresso: 100, status: "Concluído" },
        { nome: "Configuração do NVR e HD WD Purple 16TB", progresso: 90, status: "Em Andamento" },
      ],
      proximaEtapa: "Treinamento do morador para acesso ao vivo via celular e notificações",
    },
    custos: {
      orcadoTotal: 17500.0,
      executadoTotal: 16000.0,
      desvio: -1500.0,
      categorias: [
        { categoria: "Câmeras 4K e NVR Hikvision", orcado: 12000, executado: 11500 },
        { categoria: "HDs WD Purple 16TB", orcado: 3000, executado: 2800 },
        { categoria: "Instalação e Ajustes", orcado: 2500, executado: 1700 },
      ],
    },
    garantias: {
      anos: 3,
      titulo: "Garantia Oficial Hikvision e Assistência Técnica Shield",
      emissor: "Hikvision Brasil / Shield Seg",
      inicio: "2026-08-01",
      vencimento: "2029-08-01",
      cobertura: [
        "Substituição imediata de câmeras com defeito de sensor ou lente",
        "Backup das configurações do NVR em nuvem para restauração rápida",
      ],
      status: "Ativa",
      termoPdfUrl: "#",
    },
  },
  {
    id: "solar",
    nome: "Energia Solar",
    icon: Sun,
    corText: "text-amber-500",
    corBg: "bg-amber-500/10",
    corBorder: "border-amber-500/30",
    descricao:
      "Sistema fotovoltaico 14 kWp microgeração, 26x placas 550W Jinko Solar e inversor Fronius",
    materiais: [
      {
        id: "sm1",
        codigo: "SOL-01",
        nome: "Painel Fotovoltaico Jinko Solar 550W Monocristalino",
        quantidade: 26,
        unidade: "unid",
        valorUnitario: 890.0,
        status: "Comprado",
      },
      {
        id: "sm2",
        codigo: "SOL-02",
        nome: "Inversor On-Grid Fronius Symo 12.5-3-M Trifásico",
        quantidade: 1,
        unidade: "unid",
        valorUnitario: 14500.0,
        status: "Comprado",
      },
      {
        id: "sm3",
        codigo: "SOL-03",
        nome: "Estrutura de Fixação em Alumínio para Telhado Ceramic",
        quantidade: 1,
        unidade: "kit",
        valorUnitario: 3800.0,
        status: "Comprado",
      },
    ],
    fotos: [
      {
        id: "sf1",
        url: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=1200&auto=format&fit=crop&q=80",
        titulo: "Montagem dos Trilhos de Alumínio no Telhado para os Painéis",
        categoria: "Fixação Telhado",
        data: "2026-07-25",
        inspetor: "Eng. Rodrigo Solar",
      },
    ],
    checklist: [
      {
        id: "sc1",
        item: "Aterramento individual das estruturas de alumínio e string box DPS DC",
        normaRef: "ABNT NBR 16690",
        status: "Conforme",
        responsavel: "Eng. Rodrigo Solar",
        dataVerificacao: "2026-07-25",
      },
    ],
    fornecedor: {
      empresa: "Solis Engenharia Fotovoltaica",
      cnpj: "28.331.002/0001-77",
      responsavel: "Eng. Rodrigo Solar",
      telefone: "(11) 99334-1122",
      email: "rodrigo@solisenergia.com.br",
      avaliacao: 4.7,
      valorContrato: 41400.0,
      escopo:
        "Homologação na concessionária Enel, fornecimento dos painéis 550W e inversor Fronius",
      statusContrato: "Ativo - 60% Executado",
    },
    projeto: {
      codigoPrancha: "SOLAR-FOTO-001",
      titulo: "Sistema Fotovoltaico Microgeração 14kWp & Inversor Fronius",
      formato: "PDF",
      versao: "v1.1",
      responsavelTecnico: "Eng. Rodrigo Solar",
      crea: "CREA-SP 3344112",
      urlPreview:
        "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=1200&auto=format&fit=crop&q=80",
      dataAprovacao: "2026-07-20",
    },
    status: {
      progressoGeral: 60,
      faseAtual: "Montagem do Arranjo e Troca do Relógio Bidirecional",
      fases: [
        { nome: "Aprovação do Parecer de Acesso Enel", progresso: 100, status: "Concluído" },
        {
          nome: "Fixação da Estrutura de Alumínio no Telhado",
          progresso: 100,
          status: "Concluído",
        },
        { nome: "Instalação do Inversor e String Box DC", progresso: 50, status: "Em Andamento" },
        {
          nome: "Vistoria Final e Troca de Medidor Bidirecional",
          progresso: 0,
          status: "Pendente",
        },
      ],
      proximaEtapa: "Conexão das strings de corrente contínua ao inversor e teste de geração",
    },
    custos: {
      orcadoTotal: 44000.0,
      executadoTotal: 41400.0,
      desvio: -2600.0,
      categorias: [
        { categoria: "Placas Jinko Solar 550W", orcado: 24000, executado: 23140 },
        { categoria: "Inversor Fronius Symo 12.5kW", orcado: 15000, executado: 14500 },
        { categoria: "Estruturas de Fixação e Cabos DC", orcado: 5000, executado: 3760 },
      ],
    },
    garantias: {
      anos: 25,
      titulo: "Garantia de Eficiência Linear Jinko Solar 25 Anos",
      emissor: "Jinko Solar & Fronius Brasil",
      inicio: "2026-08-01",
      vencimento: "2051-08-01",
      cobertura: [
        "Garantia de geração superior a 84.8% após 25 anos de uso contínuo",
        "Garantia de 10 anos no inversor Fronius Symo",
      ],
      status: "Ativa",
      termoPdfUrl: "#",
    },
  },
  {
    id: "climatizacao",
    nome: "Ar Condicionado",
    icon: Wind,
    corText: "text-teal-300",
    corBg: "bg-teal-400/10",
    corBorder: "border-teal-400/30",
    descricao:
      "Sistema VRF Inverter Daikin, condensadora central externa escondida, evaporadoras dutadas",
    materiais: [
      {
        id: "cm1",
        codigo: "CLI-01",
        nome: "Condensadora Central Daikin VRF VRV-IV 12HP",
        quantidade: 1,
        unidade: "unid",
        valorUnitario: 32000.0,
        status: "Instalado",
      },
      {
        id: "cm2",
        codigo: "CLI-02",
        nome: "Evaporadora Dutada Embutir Daikin 18.000 BTUs",
        quantidade: 4,
        unidade: "unid",
        valorUnitario: 4200.0,
        status: "Instalado",
      },
      {
        id: "cm3",
        codigo: "CLI-03",
        nome: 'Tubo de Cobre Flexível Frigorígeno 3/8" e 5/8"',
        quantidade: 120,
        unidade: "metros",
        valorUnitario: 45.0,
        status: "Instalado",
      },
    ],
    fotos: [
      {
        id: "cf1",
        url: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&auto=format&fit=crop&q=80",
        titulo: "Infraestrutura Frigorígena e Isolamento Térmico Armaflex",
        categoria: "Tubulação Cobre",
        data: "2026-07-16",
        inspetor: "Eng. Marcos Clima",
      },
    ],
    checklist: [
      {
        id: "cc1",
        item: "Teste de estanqueidade da tubulação de cobre com Nitrogênio a 500 PSI por 24h",
        normaRef: "Daikin VRV Standard",
        status: "Conforme",
        responsavel: "Eng. Marcos Clima",
        dataVerificacao: "2026-07-17",
      },
      {
        id: "cc2",
        item: "Vácuo na tubulação atingindo nível abaixo de 500 microns com vacuômetro digital",
        normaRef: "ASHRAE Standard 15",
        status: "Conforme",
        responsavel: "Técnico Clima",
        dataVerificacao: "2026-07-18",
      },
    ],
    fornecedor: {
      empresa: "ClimaMax Refrigeração & VRF",
      cnpj: "15.992.001/0001-66",
      responsavel: "Eng. Marcos Clima",
      telefone: "(11) 98123-9988",
      email: "marcos@climamax.com.br",
      avaliacao: 4.9,
      valorContrato: 58800.0,
      escopo:
        "Sistema completo Daikin VRF, dutos flexíveis de insuflamento e grelhas de alumínio anodizado",
      statusContrato: "Ativo - 85% Executado",
    },
    projeto: {
      codigoPrancha: "CLIM-VRF-001",
      titulo: "Sistemas de Climatização VRF Inverter Multi-Split & Dutos",
      formato: "IFC",
      versao: "v1.5",
      responsavelTecnico: "Eng. Marcos Clima",
      crea: "CREA-SP 7788123",
      urlPreview:
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&auto=format&fit=crop&q=80",
      dataAprovacao: "2026-07-12",
    },
    status: {
      progressoGeral: 85,
      faseAtual: "Instalação das Grelhas Lineares de Insuflamento no Gesso",
      fases: [
        { nome: "Passagem das Linhas Frigorígenas de Cobre", progresso: 100, status: "Concluído" },
        { nome: "Teste de Pressurização com Nitrogênio", progresso: 100, status: "Concluído" },
        { nome: "Instalação da Condensadora Daikin 12HP", progresso: 100, status: "Concluído" },
        { nome: "Colocação de Grelhas e Difusores", progresso: 50, status: "Em Andamento" },
      ],
      proximaEtapa: "Carga de fluido refrigerante ecologic R410A e startup oficial Daikin",
    },
    custos: {
      orcadoTotal: 62000.0,
      executadoTotal: 58800.0,
      desvio: -3200.0,
      categorias: [
        { categoria: "Condensadora e Evaporadoras Daikin", orcado: 48000, executado: 45800 },
        { categoria: "Tubos Cobre e Isolamento Armaflex", orcado: 6000, executado: 5400 },
        { categoria: "Dutos e Grelhas Lineares", orcado: 8000, executado: 7600 },
      ],
    },
    garantias: {
      anos: 5,
      titulo: "Garantia Daikin Credenciado Premium em VRF",
      emissor: "Daikin Brasil / ClimaMax Ltd",
      inicio: "2026-08-01",
      vencimento: "2031-08-01",
      cobertura: [
        "Garantia de 5 anos no compressor inverter Daikin",
        "Atendimento emergencial em caso de interrupção em dias quentes",
      ],
      status: "Ativa",
      termoPdfUrl: "#",
    },
  },
];

export function ModulosEspecificosPage() {
  const [selectedModuleId, setSelectedModuleId] = useState<ModuleId>("eletrica");
  const [activeTab, setActiveTab] = useState<TabId>("materiais");
  const [modules, setModules] = useState<SpecificModule[]>(MODULES_DATA);

  // SEARCH & FILTER STATES
  const [materialSearch, setMaterialSearch] = useState("");
  const [activePhotoModal, setActivePhotoModal] = useState<PhotoRecord | null>(null);

  // ADD MATERIAL FORM MODAL
  const [isAddMaterialOpen, setIsAddMaterialOpen] = useState(false);
  const [newMatCodigo, setNewMatCodigo] = useState("");
  const [newMatNome, setNewMatNome] = useState("");
  const [newMatQtd, setNewMatQtd] = useState(1);
  const [newMatUnidade, setNewMatUnidade] = useState("unid");
  const [newMatValor, setNewMatValor] = useState(50);

  // ADD CHECKLIST FORM MODAL
  const [isAddChecklistOpen, setIsAddChecklistOpen] = useState(false);
  const [newCheckItem, setNewCheckItem] = useState("");
  const [newCheckNorma, setNewCheckNorma] = useState("NBR / ABNT");

  // SELECTED MODULE OBJECT
  const currentModule = useMemo(() => {
    return modules.find((m) => m.id === selectedModuleId) || modules[0];
  }, [modules, selectedModuleId]);

  // STATS TOTALS ACROSS ALL 10 MODULES
  const totalOrcadoAll = useMemo(() => {
    return modules.reduce((acc, m) => acc + m.custos.orcadoTotal, 0);
  }, [modules]);

  const totalExecutadoAll = useMemo(() => {
    return modules.reduce((acc, m) => acc + m.custos.executadoTotal, 0);
  }, [modules]);

  const avgProgressAll = useMemo(() => {
    const sum = modules.reduce((acc, m) => acc + m.status.progressoGeral, 0);
    return Math.round(sum / modules.length);
  }, [modules]);

  // HANDLER: Add new material item to active module
  const handleAddMaterial = () => {
    if (!newMatNome.trim() || !newMatCodigo.trim()) {
      toast.error("Preencha o código e nome do material.");
      return;
    }

    const newItem: MaterialItem = {
      id: `mat-${Date.now()}`,
      codigo: newMatCodigo.toUpperCase(),
      nome: newMatNome,
      quantidade: Number(newMatQtd),
      unidade: newMatUnidade,
      valorUnitario: Number(newMatValor),
      status: "Comprado",
    };

    setModules((prev) =>
      prev.map((m) => {
        if (m.id !== currentModule.id) return m;
        return {
          ...m,
          materiais: [newItem, ...m.materiais],
        };
      }),
    );

    setIsAddMaterialOpen(false);
    setNewMatCodigo("");
    setNewMatNome("");
    toast.success(`Material "${newItem.nome}" adicionado ao módulo ${currentModule.nome}!`);
  };

  // HANDLER: Toggle Checklist Item Status
  const handleToggleChecklistStatus = (itemId: string) => {
    setModules((prev) =>
      prev.map((m) => {
        if (m.id !== currentModule.id) return m;
        const updatedChecklist = m.checklist.map((chk) => {
          if (chk.id !== itemId) return chk;
          const nextStatus =
            chk.status === "Conforme"
              ? "Não Conforme"
              : chk.status === "Não Conforme"
                ? "Em Andamento"
                : "Conforme";
          return { ...chk, status: nextStatus as ChecklistItem["status"] };
        });
        return { ...m, checklist: updatedChecklist };
      }),
    );

    toast.success("Status de inspeção técnica atualizado!");
  };

  // HANDLER: Add new checklist item
  const handleAddChecklistItem = () => {
    if (!newCheckItem.trim()) {
      toast.error("Digite a descrição da inspeção técnica.");
      return;
    }

    const newChk: ChecklistItem = {
      id: `chk-${Date.now()}`,
      item: newCheckItem.trim(),
      normaRef: newCheckNorma.trim() || "NBR TÉCNICA",
      status: "Em Andamento",
      responsavel: "Eng. Ricardo Maia",
      dataVerificacao: new Date().toISOString().split("T")[0],
    };

    setModules((prev) =>
      prev.map((m) => {
        if (m.id !== currentModule.id) return m;
        return {
          ...m,
          checklist: [newChk, ...m.checklist],
        };
      }),
    );

    setIsAddChecklistOpen(false);
    setNewCheckItem("");
    toast.success("Item de vistoria adicionado ao checklist!");
  };

  const IconComponent = currentModule.icon;

  return (
    <PageShell
      title="Módulos Específicos de Engenharia & Instalações"
      subtitle="Central de controle especializada para as 10 disciplinas técnicas da obra: Elétrica, Hidráulica, Gesso, Iluminação, Automação, Rede, Internet, CFTV, Energia Solar e Ar Condicionado."
      actions={
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              toast.info("Gerando relatório consolidated com as 10 disciplinas...");
              setTimeout(() => {
                toast.success("Relatório Técnico dos Módulos exportado com sucesso (PDF)!");
              }, 1200);
            }}
            className="rounded-xl h-9 text-xs gap-1.5 border-border/60 hover:bg-muted/40 cursor-pointer"
          >
            <Download className="h-4 w-4 text-amber-500" /> Relatório Executivo 10 Módulos
          </Button>
        </div>
      }
    >
      {/* KPIS OVERVIEW FOR ALL MODULES */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Disciplinas Especializadas"
          value="10 Módulos"
          sub="100% de cobertura técnica"
          icon={Layers}
          tone="gold"
        />
        <KpiCard
          label="Progresso Médio Global"
          value={`${avgProgressAll}% Concluído`}
          sub="Evolução conforme cronograma S9"
          icon={Activity}
          tone="emerald"
        />
        <KpiCard
          label="Orçamento Acumulado"
          value={`R$ ${totalOrcadoAll.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`}
          sub={`Executado: R$ ${totalExecutadoAll.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`}
          icon={DollarSign}
          tone="amber"
        />
        <KpiCard
          label="Garantias Ativas"
          value="10 Módulos Cobertos"
          sub="Com termos e ARTs validadas"
          icon={ShieldCheck}
          tone="emerald"
        />
      </div>

      {/* MODULE SELECTOR TABS BAR (10 MODULES) */}
      <GlassCard className="p-3 space-y-3 border-border/60">
        <div className="flex items-center justify-between border-b border-border/40 pb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" /> Selecione o Módulo Técnico (10
            Especialidades)
          </span>
          <span className="text-[11px] font-mono text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
            {currentModule.nome} • {currentModule.status.progressoGeral}%
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
          {modules.map((mod) => {
            const ModIcon = mod.icon;
            const isSelected = mod.id === selectedModuleId;

            return (
              <button
                key={mod.id}
                onClick={() => setSelectedModuleId(mod.id)}
                className={`flex items-center gap-2 p-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer text-left border ${
                  isSelected
                    ? "bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-lg scale-[1.02]"
                    : "bg-muted/30 text-muted-foreground hover:bg-muted/70 hover:text-foreground border-border/40"
                }`}
              >
                <div
                  className={`p-1.5 rounded-lg flex items-center justify-center shrink-0 ${
                    isSelected ? "bg-slate-950 text-amber-400" : `${mod.corBg} ${mod.corText}`
                  }`}
                >
                  <ModIcon className="h-4 w-4" />
                </div>
                <div className="truncate">
                  <div className="truncate leading-tight font-bold">{mod.nome}</div>
                  <div
                    className={`text-[10px] font-mono ${
                      isSelected ? "text-slate-900 font-semibold" : "text-muted-foreground"
                    }`}
                  >
                    {mod.status.progressoGeral}% ok
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </GlassCard>

      {/* SELECTED MODULE HEADER BANNER */}
      <GlassCard className="p-5 space-y-4 border-amber-500/30 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div
              className={`p-3 rounded-2xl ${currentModule.corBg} ${currentModule.corText} border ${currentModule.corBorder}`}
            >
              <IconComponent className="h-7 w-7" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg font-bold text-foreground">{currentModule.nome}</h2>
                <Badge
                  variant="outline"
                  className={`text-xs font-semibold ${currentModule.corBg} ${currentModule.corText} ${currentModule.corBorder}`}
                >
                  Módulo de Instalações
                </Badge>
                <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/40 font-mono text-[11px]">
                  Fase: {currentModule.status.faseAtual}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-1 max-w-2xl">
                {currentModule.descricao}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-950/80 p-3 rounded-xl border border-border/50 text-xs">
            <div>
              <div className="text-muted-foreground text-[10px]">Empresa Contratada</div>
              <div className="font-bold text-foreground truncate max-w-[180px]">
                {currentModule.fornecedor.empresa}
              </div>
              <div className="text-emerald-400 text-[10px] font-mono font-semibold">
                {currentModule.fornecedor.telefone}
              </div>
            </div>
            <Button
              size="sm"
              onClick={() => {
                toast.success(
                  `Iniciando contato via WhatsApp com ${currentModule.fornecedor.responsavel}...`,
                );
              }}
              className="rounded-xl h-8 text-xs bg-emerald-600 hover:bg-emerald-500 text-white gap-1 cursor-pointer"
            >
              <Phone className="h-3.5 w-3.5" /> Contato
            </Button>
          </div>
        </div>

        {/* Global Module Progress Bar */}
        <div className="space-y-1.5 pt-2 border-t border-border/40">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-muted-foreground flex items-center gap-1">
              <Activity className="h-3.5 w-3.5 text-amber-500" /> Progresso Físico de Execução
            </span>
            <span className="font-bold text-amber-400">
              {currentModule.status.progressoGeral}% Concluído
            </span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-amber-500 to-emerald-400 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${currentModule.status.progressoGeral}%` }}
            />
          </div>
        </div>
      </GlassCard>

      {/* 8 REQUIRED TABS FOR THE MODULE */}
      <GlassCard className="p-0 overflow-hidden border-border/60">
        {/* Tabs Bar */}
        <div className="flex items-center gap-1 p-2 bg-slate-900/90 border-b border-border/60 overflow-x-auto scrollbar-none">
          {[
            {
              id: "materiais",
              label: "Materiais",
              icon: Package,
              count: currentModule.materiais.length,
            },
            { id: "fotos", label: "Fotos", icon: Camera, count: currentModule.fotos.length },
            {
              id: "checklist",
              label: "Checklist",
              icon: CheckSquare,
              count: currentModule.checklist.length,
            },
            { id: "fornecedor", label: "Fornecedor", icon: Building2 },
            {
              id: "projeto",
              label: "Projeto",
              icon: FileText,
              format: currentModule.projeto.formato,
            },
            { id: "status", label: "Status & Fases", icon: Activity },
            { id: "custos", label: "Custos", icon: DollarSign },
            {
              id: "garantias",
              label: "Garantias",
              icon: ShieldCheck,
              status: currentModule.garantias.status,
            },
          ].map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabId)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? "bg-amber-500 text-slate-950 font-bold shadow-md"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
                }`}
              >
                <TabIcon className="h-3.5 w-3.5" />
                {tab.label}
                {tab.count !== undefined && (
                  <Badge
                    variant="outline"
                    className={`ml-1 text-[10px] px-1.5 py-0 ${
                      isActive
                        ? "bg-slate-950/20 text-slate-950 border-slate-950/30"
                        : "bg-muted/50 text-muted-foreground"
                    }`}
                  >
                    {tab.count}
                  </Badge>
                )}
                {tab.format && (
                  <Badge
                    variant="outline"
                    className={`ml-1 text-[10px] px-1 py-0 ${
                      isActive
                        ? "bg-slate-950/20 text-slate-950"
                        : "bg-purple-500/20 text-purple-300 border-purple-500/30"
                    }`}
                  >
                    {tab.format}
                  </Badge>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB CONTENTS */}
        <div className="p-5">
          {/* 1. MATERIAIS */}
          {activeTab === "materiais" && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                    <Package className="h-4 w-4 text-amber-500" /> Lista de Materiais do Módulo{" "}
                    {currentModule.nome}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Controle de insumos, quantitativos, custos unitários e status de
                    aquisição/instalação.
                  </p>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <div className="relative w-full sm:w-64">
                    <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Buscar material..."
                      value={materialSearch}
                      onChange={(e) => setMaterialSearch(e.target.value)}
                      className="pl-8 h-8 text-xs rounded-xl bg-background/80"
                    />
                  </div>

                  <Button
                    size="sm"
                    onClick={() => setIsAddMaterialOpen(true)}
                    className="rounded-xl h-8 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-slate-950 gap-1 shrink-0 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" /> Adicionar Material
                  </Button>
                </div>
              </div>

              {/* Table of Materials */}
              <div className="overflow-x-auto rounded-xl border border-border/50">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-900 text-muted-foreground font-mono uppercase text-[10px]">
                    <tr>
                      <th className="p-3">Código</th>
                      <th className="p-3">Material / Descrição</th>
                      <th className="p-3 text-center">Quantidade</th>
                      <th className="p-3 text-right">Valor Unitário</th>
                      <th className="p-3 text-right">Valor Total</th>
                      <th className="p-3 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40">
                    {currentModule.materiais
                      .filter(
                        (m) =>
                          m.nome.toLowerCase().includes(materialSearch.toLowerCase()) ||
                          m.codigo.toLowerCase().includes(materialSearch.toLowerCase()),
                      )
                      .map((mat) => {
                        const totalItem = mat.quantidade * mat.valorUnitario;
                        return (
                          <tr key={mat.id} className="hover:bg-muted/30 transition-colors">
                            <td className="p-3 font-mono font-bold text-amber-400">{mat.codigo}</td>
                            <td className="p-3 font-semibold text-foreground">{mat.nome}</td>
                            <td className="p-3 text-center font-mono">
                              {mat.quantidade}{" "}
                              <span className="text-muted-foreground text-[10px]">
                                {mat.unidade}
                              </span>
                            </td>
                            <td className="p-3 text-right font-mono text-muted-foreground">
                              R${" "}
                              {mat.valorUnitario.toLocaleString("pt-BR", {
                                minimumFractionDigits: 2,
                              })}
                            </td>
                            <td className="p-3 text-right font-mono font-bold text-foreground">
                              R$ {totalItem.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                            </td>
                            <td className="p-3 text-center">
                              <Badge
                                variant="outline"
                                className={`text-[10px] ${
                                  mat.status === "Instalado"
                                    ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
                                    : mat.status === "Comprado"
                                      ? "bg-blue-500/20 text-blue-400 border-blue-500/40"
                                      : "bg-amber-500/20 text-amber-400 border-amber-500/40"
                                }`}
                              >
                                {mat.status}
                              </Badge>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 2. FOTOS */}
          {activeTab === "fotos" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                    <Camera className="h-4 w-4 text-amber-500" /> Registro Fotográfico e Vistoria
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Evidências fotográficas da instalação, cabos, testes de carga e montagem.
                  </p>
                </div>

                <Button
                  size="sm"
                  onClick={() => {
                    toast.info("Simulando upload de nova foto da obra...");
                    setTimeout(() => {
                      const newPhoto: PhotoRecord = {
                        id: `f-${Date.now()}`,
                        url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1200&auto=format&fit=crop&q=80",
                        titulo: `Vistoria Adicional ${currentModule.nome}`,
                        categoria: "Instalação",
                        data: new Date().toISOString().split("T")[0],
                        inspetor: "Eng. Ricardo Maia",
                      };
                      setModules((prev) =>
                        prev.map((m) =>
                          m.id === currentModule.id ? { ...m, fotos: [newPhoto, ...m.fotos] } : m,
                        ),
                      );
                      toast.success("Foto registrada com sucesso!");
                    }, 800);
                  }}
                  className="rounded-xl h-8 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-slate-950 gap-1 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" /> Adicionar Foto
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {currentModule.fotos.map((foto) => (
                  <div
                    key={foto.id}
                    onClick={() => setActivePhotoModal(foto)}
                    className="group relative rounded-xl overflow-hidden border border-border/50 bg-slate-950 aspect-[4/3] cursor-pointer hover:border-amber-500/50 transition-all shadow-md"
                  >
                    <img
                      src={foto.url}
                      alt={foto.titulo}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-slate-950/80 text-amber-400 border border-slate-700 text-[10px]">
                        {foto.categoria}
                      </Badge>
                    </div>
                    <div className="absolute bottom-2 left-2 right-2 space-y-0.5 text-xs">
                      <div className="font-bold text-foreground truncate">{foto.titulo}</div>
                      <div className="text-[10px] text-muted-foreground flex items-center justify-between font-mono">
                        <span>📅 {foto.data}</span>
                        <span>👤 {foto.inspetor}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. CHECKLIST */}
          {activeTab === "checklist" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                    <CheckSquare className="h-4 w-4 text-amber-500" /> Checklist de Qualidade e
                    Normas ABNT
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Verificações técnicas, testes de pressão, estanqueidade e megômetro.
                  </p>
                </div>

                <Button
                  size="sm"
                  onClick={() => setIsAddChecklistOpen(true)}
                  className="rounded-xl h-8 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-slate-950 gap-1 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" /> Novo Item de Vistoria
                </Button>
              </div>

              <div className="space-y-2">
                {currentModule.checklist.map((chk) => (
                  <div
                    key={chk.id}
                    className="p-3.5 rounded-xl border border-border/50 bg-slate-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-amber-500/30 transition-all"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-xs text-foreground">{chk.item}</span>
                        <Badge
                          variant="outline"
                          className="text-[10px] font-mono bg-amber-500/10 text-amber-400 border-amber-500/30"
                        >
                          {chk.normaRef}
                        </Badge>
                      </div>
                      <div className="text-[11px] text-muted-foreground flex items-center gap-3 font-mono">
                        <span>Responsável: {chk.responsavel}</span>
                        <span>•</span>
                        <span>Data: {chk.dataVerificacao}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleToggleChecklistStatus(chk.id)}
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                          chk.status === "Conforme"
                            ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40 hover:bg-emerald-500/30"
                            : chk.status === "Não Conforme"
                              ? "bg-red-500/20 text-red-400 border-red-500/40 hover:bg-red-500/30"
                              : "bg-amber-500/20 text-amber-400 border-amber-500/40 hover:bg-amber-500/30"
                        }`}
                      >
                        {chk.status === "Conforme" && <CheckCircle2 className="h-3.5 w-3.5" />}
                        {chk.status === "Não Conforme" && <XCircle className="h-3.5 w-3.5" />}
                        {chk.status === "Em Andamento" && <Clock className="h-3.5 w-3.5" />}
                        {chk.status} (Mudar)
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. FORNECEDOR */}
          {activeTab === "fornecedor" && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                  <Building2 className="h-4 w-4 text-amber-500" /> Fornecedor Contratado & Dados
                  Técnicos
                </h3>
                <p className="text-xs text-muted-foreground">
                  Perfil da empresa responsável pelo fornecimento e execução deste módulo.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-border/50 bg-slate-900/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-foreground">
                      {currentModule.fornecedor.empresa}
                    </span>
                    <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/40 text-[10px]">
                      ★ {currentModule.fornecedor.avaliacao} / 5.0
                    </Badge>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between border-b border-border/30 pb-1.5">
                      <span className="text-muted-foreground">CNPJ / Inscrição:</span>
                      <span className="font-mono text-foreground">
                        {currentModule.fornecedor.cnpj}
                      </span>
                    </div>
                    <div className="flex justify-between border-b border-border/30 pb-1.5">
                      <span className="text-muted-foreground">Responsável Técnico:</span>
                      <span className="text-foreground font-medium">
                        {currentModule.fornecedor.responsavel}
                      </span>
                    </div>
                    <div className="flex justify-between border-b border-border/30 pb-1.5">
                      <span className="text-muted-foreground">Telefone / WhatsApp:</span>
                      <span className="font-mono text-amber-400 font-bold">
                        {currentModule.fornecedor.telefone}
                      </span>
                    </div>
                    <div className="flex justify-between border-b border-border/30 pb-1.5">
                      <span className="text-muted-foreground">E-mail Comercial:</span>
                      <span className="text-foreground">{currentModule.fornecedor.email}</span>
                    </div>
                    <div className="flex justify-between pt-1">
                      <span className="text-muted-foreground">Valor do Contrato:</span>
                      <span className="font-mono font-bold text-emerald-400 text-sm">
                        R${" "}
                        {currentModule.fornecedor.valorContrato.toLocaleString("pt-BR", {
                          minimumFractionDigits: 2,
                        })}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-border/50 bg-slate-900/60 space-y-3">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-amber-400">
                    Escopo do Contrato
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {currentModule.fornecedor.escopo}
                  </p>

                  <div className="pt-2 border-t border-border/30 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Status do Contrato:</span>
                    <Badge
                      variant="outline"
                      className="text-xs font-mono bg-blue-500/10 text-blue-400 border-blue-500/30"
                    >
                      {currentModule.fornecedor.statusContrato}
                    </Badge>
                  </div>

                  <div className="pt-2 flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => toast.success("Visualizando contrato assinado em PDF...")}
                      className="rounded-xl text-xs h-8 bg-slate-800 hover:bg-slate-700 text-foreground w-full gap-1 cursor-pointer"
                    >
                      <FileText className="h-3.5 w-3.5 text-amber-500" /> Contrato Assinado
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 5. PROJETO */}
          {activeTab === "projeto" && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                  <FileText className="h-4 w-4 text-amber-500" /> Projeto Técnico & Prancha
                  Vinculada
                </h3>
                <p className="text-xs text-muted-foreground">
                  Desenhos executivos, pranchas CAD DWG, PDF e modelos IFC 3D com ART do
                  responsável.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-border/50 bg-slate-900/60 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <FileCode className="h-8 w-8" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-amber-400">
                        {currentModule.projeto.codigoPrancha}
                      </span>
                      <Badge
                        variant="outline"
                        className="text-[10px] bg-purple-500/20 text-purple-300 border-purple-500/30"
                      >
                        {currentModule.projeto.formato}
                      </Badge>
                      <Badge variant="outline" className="text-[10px] bg-muted/40 font-mono">
                        {currentModule.projeto.versao}
                      </Badge>
                    </div>
                    <h4 className="font-bold text-sm text-foreground mt-0.5">
                      {currentModule.projeto.titulo}
                    </h4>
                    <p className="text-xs text-muted-foreground font-mono">
                      Resp. Técnico: {currentModule.projeto.responsavelTecnico} (
                      {currentModule.projeto.crea})
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 w-full md:w-auto">
                  <Button
                    size="sm"
                    onClick={() =>
                      toast.info(`Abrindo prancha ${currentModule.projeto.codigoPrancha}...`)
                    }
                    className="rounded-xl h-9 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-slate-950 gap-1 w-full md:w-auto cursor-pointer"
                  >
                    <ExternalLink className="h-3.5 w-3.5" /> Visualizar Prancha
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* 6. STATUS */}
          {activeTab === "status" && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                  <Activity className="h-4 w-4 text-amber-500" /> Cronograma de Fases do Módulo
                </h3>
                <p className="text-xs text-muted-foreground">
                  Evolução etapa por etapa do planejamento de execução do subsistema.
                </p>
              </div>

              <div className="space-y-3">
                {currentModule.status.fases.map((fase, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl border border-border/50 bg-slate-900/60 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-foreground flex items-center gap-2">
                        <span className="font-mono text-amber-400 font-bold">0{idx + 1}.</span>{" "}
                        {fase.nome}
                      </span>
                      <Badge
                        variant="outline"
                        className={`text-[10px] ${
                          fase.status === "Concluído"
                            ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
                            : fase.status === "Em Andamento"
                              ? "bg-amber-500/20 text-amber-400 border-amber-500/40"
                              : "bg-muted/40 text-muted-foreground"
                        }`}
                      >
                        {fase.status} ({fase.progresso}%)
                      </Badge>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          fase.status === "Concluído" ? "bg-emerald-400" : "bg-amber-500"
                        }`}
                        style={{ width: `${fase.progresso}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. CUSTOS */}
          {activeTab === "custos" && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                  <DollarSign className="h-4 w-4 text-amber-500" /> Detalhamento de Custos (Orçado
                  vs Realizado)
                </h3>
                <p className="text-xs text-muted-foreground">
                  Comparativo financeiro entre o orçamento inicial e o valor executado.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-900 border border-border/50">
                  <div className="text-[11px] text-muted-foreground">Orçado Total</div>
                  <div className="text-base font-bold font-mono text-foreground">
                    R${" "}
                    {currentModule.custos.orcadoTotal.toLocaleString("pt-BR", {
                      minimumFractionDigits: 2,
                    })}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900 border border-border/50">
                  <div className="text-[11px] text-muted-foreground">Executado Realizado</div>
                  <div className="text-base font-bold font-mono text-emerald-400">
                    R${" "}
                    {currentModule.custos.executadoTotal.toLocaleString("pt-BR", {
                      minimumFractionDigits: 2,
                    })}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900 border border-border/50">
                  <div className="text-[11px] text-muted-foreground">Desvio / Economia</div>
                  <div className="text-base font-bold font-mono text-emerald-400">
                    R${" "}
                    {Math.abs(currentModule.custos.desvio).toLocaleString("pt-BR", {
                      minimumFractionDigits: 2,
                    })}{" "}
                    (Economia)
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                {currentModule.custos.categorias.map((cat, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-border/50 bg-slate-900/60 flex items-center justify-between text-xs"
                  >
                    <span className="font-semibold text-foreground">{cat.categoria}</span>
                    <div className="flex items-center gap-4 font-mono">
                      <span className="text-muted-foreground">
                        Orçado: R$ {cat.orcado.toLocaleString("pt-BR")}
                      </span>
                      <span className="font-bold text-amber-400">
                        Executado: R$ {cat.executado.toLocaleString("pt-BR")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 8. GARANTIAS */}
          {activeTab === "garantias" && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-amber-500" /> Termo de Garantia e Coberturas
                  do Módulo
                </h3>
                <p className="text-xs text-muted-foreground">
                  Garantia técnica concedida pela contratada e pelos fabricantes dos equipamentos.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-sm text-foreground">
                      {currentModule.garantias.titulo}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Emissor: {currentModule.garantias.emissor}
                    </p>
                  </div>
                  <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/40 text-xs font-mono font-bold">
                    {currentModule.garantias.anos} Anos de Garantia
                  </Badge>
                </div>

                <div className="space-y-1 pt-2 border-t border-border/30 text-xs">
                  <div className="text-muted-foreground font-semibold">Itens Cobertos:</div>
                  <ul className="space-y-1 pl-4 list-disc text-foreground/90">
                    {currentModule.garantias.cobertura.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex items-center justify-between text-xs font-mono">
                  <span className="text-muted-foreground">
                    Vigência: {currentModule.garantias.inicio} até{" "}
                    {currentModule.garantias.vencimento}
                  </span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => toast.success("Baixando Termo de Garantia assinado...")}
                    className="rounded-xl text-xs h-8 border-amber-500/40 text-amber-400 hover:bg-amber-500/10 gap-1 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" /> Baixar Termo PDF
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </GlassCard>

      {/* PHOTO PREVIEW LIGHTBOX DIALOG */}
      <Dialog open={!!activePhotoModal} onOpenChange={() => setActivePhotoModal(null)}>
        <DialogContent className="max-w-3xl bg-slate-950 border-border/80 text-foreground p-0 overflow-hidden rounded-2xl shadow-2xl">
          {activePhotoModal && (
            <div>
              <div className="relative aspect-[16/10] bg-black">
                <img
                  src={activePhotoModal.url}
                  alt={activePhotoModal.titulo}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="p-4 bg-slate-900 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-foreground">{activePhotoModal.titulo}</h4>
                  <p className="text-xs text-muted-foreground font-mono">
                    Inspetor: {activePhotoModal.inspetor} • Data: {activePhotoModal.data}
                  </p>
                </div>
                <Button
                  size="sm"
                  onClick={() => setActivePhotoModal(null)}
                  className="rounded-xl text-xs bg-amber-500 text-slate-950 font-bold"
                >
                  Fechar
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* ADD MATERIAL MODAL */}
      <Dialog open={isAddMaterialOpen} onOpenChange={setIsAddMaterialOpen}>
        <DialogContent className="max-w-md bg-slate-950 border-border/80 text-foreground p-6 rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-base font-bold text-foreground flex items-center gap-2">
              <Package className="h-5 w-5 text-amber-500" /> Adicionar Material ao Módulo{" "}
              {currentModule.nome}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-3 mt-4 text-xs">
            <div>
              <label className="text-muted-foreground block mb-1">
                Código do Material (ex: ELE-06):
              </label>
              <Input
                value={newMatCodigo}
                onChange={(e) => setNewMatCodigo(e.target.value)}
                placeholder="ELE-06"
                className="bg-slate-900 border-border/60"
              />
            </div>
            <div>
              <label className="text-muted-foreground block mb-1">Nome / Descrição:</label>
              <Input
                value={newMatNome}
                onChange={(e) => setNewMatNome(e.target.value)}
                placeholder="Ex: Disjuntor 40A Schneider"
                className="bg-slate-900 border-border/60"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-muted-foreground block mb-1">Quantidade:</label>
                <Input
                  type="number"
                  value={newMatQtd}
                  onChange={(e) => setNewMatQtd(Number(e.target.value))}
                  className="bg-slate-900 border-border/60"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">Unidade:</label>
                <Input
                  value={newMatUnidade}
                  onChange={(e) => setNewMatUnidade(e.target.value)}
                  placeholder="unid"
                  className="bg-slate-900 border-border/60"
                />
              </div>
              <div>
                <label className="text-muted-foreground block mb-1">Valor Unit (R$):</label>
                <Input
                  type="number"
                  value={newMatValor}
                  onChange={(e) => setNewMatValor(Number(e.target.value))}
                  className="bg-slate-900 border-border/60"
                />
              </div>
            </div>

            <div className="pt-3 flex justify-end gap-2">
              <Button variant="ghost" size="sm" onClick={() => setIsAddMaterialOpen(false)}>
                Cancelar
              </Button>
              <Button
                size="sm"
                onClick={handleAddMaterial}
                className="bg-amber-500 text-slate-950 font-bold"
              >
                Salvar Material
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ADD CHECKLIST MODAL */}
      <Dialog open={isAddChecklistOpen} onOpenChange={setIsAddChecklistOpen}>
        <DialogContent className="max-w-md bg-slate-950 border-border/80 text-foreground p-6 rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-base font-bold text-foreground flex items-center gap-2">
              <CheckSquare className="h-5 w-5 text-amber-500" /> Nova Vistoria Técnica (
              {currentModule.nome})
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-3 mt-4 text-xs">
            <div>
              <label className="text-muted-foreground block mb-1">Item a Vistoriar / Testar:</label>
              <Input
                value={newCheckItem}
                onChange={(e) => setNewCheckItem(e.target.value)}
                placeholder="Ex: Teste de estanqueidade no barramento..."
                className="bg-slate-900 border-border/60"
              />
            </div>
            <div>
              <label className="text-muted-foreground block mb-1">
                Norma de Referência / ABNT:
              </label>
              <Input
                value={newCheckNorma}
                onChange={(e) => setNewCheckNorma(e.target.value)}
                placeholder="Ex: NBR 5410 Item 6.2"
                className="bg-slate-900 border-border/60"
              />
            </div>

            <div className="pt-3 flex justify-end gap-2">
              <Button variant="ghost" size="sm" onClick={() => setIsAddChecklistOpen(false)}>
                Cancelar
              </Button>
              <Button
                size="sm"
                onClick={handleAddChecklistItem}
                className="bg-amber-500 text-slate-950 font-bold"
              >
                Cadastrar Vistoria
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </PageShell>
  );
}
