import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { GlassCard, PageShell } from "@/components/page-shell";
import { PlantaPdfAnalyzer } from "@/components/planta-pdf-analyzer";
import { KpiCard } from "@/components/design-system/kpi-card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  Home,
  Utensils,
  BedDouble,
  Bath,
  Shirt,
  Car,
  Flame,
  Waves,
  Trees,
  DollarSign,
  Camera,
  FileText,
  AlertTriangle,
  Calendar,
  Boxes,
  Truck,
  History,
  Activity,
  Plus,
  Download,
  Layers,
  ListChecks,
  Sparkles,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  MessageSquare,
  ChevronRight,
  Eye,
  Sliders,
} from "lucide-react";

export const Route = createFileRoute("/planta-baixa")({
  head: () => ({
    meta: [
      { title: "Planta Baixa Interativa · Obralux SaaS" },
      {
        name: "description",
        content:
          "Planta baixa arquitetônica interativa com sincronização automática em tempo real. Clique em qualquer ambiente para visualizar fotos, projetos, materiais, custos, histórico, checklist, fornecedores, pendências, cronograma e status.",
      },
      { property: "og:title", content: "Planta Baixa Interativa · Obralux SaaS" },
      {
        property: "og:description",
        content: "Navegação vetorial inteligente por cômodo com painel lateral sincronizado 360°.",
      },
    ],
  }),
  component: PlantaBaixaInterativaPage,
});

// TYPES FOR ROOM DATA
export type RoomId =
  | "sala"
  | "cozinha"
  | "quartos"
  | "banheiros"
  | "lavanderia"
  | "garagem"
  | "area_gourmet"
  | "piscina"
  | "jardim";

export type FloorLevel = "terreo" | "superior" | "externa" | "todos";

export interface RoomChecklist {
  id: string;
  task: string;
  feito: boolean;
  responsavel: string;
}

export interface RoomCusto {
  id: string;
  descricao: string;
  categoria: string;
  orcado: number;
  realizado: number;
}

export interface RoomFoto {
  id: string;
  url: string;
  legenda: string;
  data: string;
  fase: string;
}

export interface RoomProjeto {
  id: string;
  nome: string;
  tipo: "Arquitetônico" | "Elétrico" | "Hidráulico" | "Marcenaria" | "Gesso" | "Iluminação";
  versao: string;
  dataAtualizacao: string;
  tamanho: string;
}

export interface RoomMaterial {
  id: string;
  nome: string;
  quantidade: string;
  fornecedor: string;
  statusEntrega: "Entregue" | "Em Trânsito" | "Pendente";
}

export interface RoomFornecedor {
  id: string;
  empresa: string;
  especialidade: string;
  responsavel: string;
  telefone: string;
  statusServico: "Concluído" | "Em Execução" | "Aguardando";
  valorContrato: number;
}

export interface RoomPendencia {
  id: string;
  descricao: string;
  prioridade: "Alta" | "Média" | "Baixa";
  responsavel: string;
  status: "Pendente" | "Em Andamento" | "Resolvido";
  prazo: string;
}

export interface RoomCronogramaEtapa {
  id: string;
  etapa: string;
  inicio: string;
  fim: string;
  progresso: number;
  status: "Concluído" | "Em Andamento" | "Atrasado" | "Não Iniciado";
}

export interface RoomHistoricoItem {
  id: string;
  data: string;
  autor: string;
  acao: string;
  detalhes: string;
}

export interface PlantaRoomData {
  id: RoomId;
  nome: string;
  floor: "terreo" | "superior" | "externa";
  categoria: string;
  icon: React.ElementType;
  percentualConcluido: number;
  statusObra: "Concluído" | "Em Andamento" | "Aguardando Material" | "Em Vistoria";
  faseAtual: string;
  custoOrcado: number;
  custoRealizado: number;
  areaM2: number;
  bannerFoto: string;

  // SVG Coordinates on Plan (for rendering 2D vector room shape)
  svgCoords: {
    x: number;
    y: number;
    width: number;
    height: number;
    labelX: number;
    labelY: number;
  };

  checklist: RoomChecklist[];
  custos: RoomCusto[];
  fotos: RoomFoto[];
  projetos: RoomProjeto[];
  materiais: RoomMaterial[];
  fornecedores: RoomFornecedor[];
  pendencias: RoomPendencia[];
  cronograma: RoomCronogramaEtapa[];
  historico: RoomHistoricoItem[];
}

// INITIAL SEED DATA FOR ALL 9 ROOMS
const INITIAL_PLANTA_DATA: PlantaRoomData[] = [
  {
    id: "sala",
    nome: "Sala de Estar & Jantar",
    floor: "terreo",
    categoria: "Social / Convivência",
    icon: Home,
    percentualConcluido: 78,
    statusObra: "Em Andamento",
    faseAtual: "Instalação de Painel Ripado & Revestimento",
    custoOrcado: 95000,
    custoRealizado: 84200,
    areaM2: 48,
    bannerFoto:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&auto=format&fit=crop&q=80",
    svgCoords: { x: 40, y: 180, width: 240, height: 180, labelX: 160, labelY: 270 },
    checklist: [
      {
        id: "c1",
        task: "Contra-piso autonivelante executado",
        feito: true,
        responsavel: "Pedreiro Reinaldo",
      },
      {
        id: "c2",
        task: "Porcelanato Portobello 120x120 assentado",
        feito: true,
        responsavel: "Equipe Revestimento",
      },
      {
        id: "c3",
        task: "Rejuntamento epóxi fosco aplicado",
        feito: true,
        responsavel: "Equipe Revestimento",
      },
      {
        id: "c4",
        task: "Rodapé embutido de 15cm instalado",
        feito: false,
        responsavel: "Marcenaria",
      },
      {
        id: "c5",
        task: "Infraestrutura de automação de som e TV",
        feito: false,
        responsavel: "Eletricista Viana",
      },
    ],
    custos: [
      {
        id: "cust-1",
        descricao: "Porcelanato 120x120 Calacatta",
        categoria: "Revestimento",
        orcado: 25000,
        realizado: 24800,
      },
      {
        id: "cust-2",
        descricao: "Painel Ripado Freijó Cumaru",
        categoria: "Marcenaria",
        orcado: 38000,
        realizado: 35000,
      },
      {
        id: "cust-3",
        descricao: "Iluminação Técnica e Pendente",
        categoria: "Iluminação",
        orcado: 18000,
        realizado: 14400,
      },
      {
        id: "cust-4",
        descricao: "Gesso Tabica com Sanca",
        categoria: "Gesso",
        orcado: 14000,
        realizado: 10000,
      },
    ],
    fotos: [
      {
        id: "f1",
        url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500&auto=format&fit=crop&q=60",
        legenda: "Visão geral do living com porcelanato",
        data: "2026-07-20",
        fase: "Piso",
      },
      {
        id: "f2",
        url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=500&auto=format&fit=crop&q=60",
        legenda: "Montagem do painel de madeira",
        data: "2026-07-24",
        fase: "Marcenaria",
      },
    ],
    projetos: [
      {
        id: "p1",
        nome: "ARQ-SALA-LAYOUT-R04.pdf",
        tipo: "Arquitetônico",
        versao: "v2.1",
        dataAtualizacao: "2026-06-15",
        tamanho: "4.8 MB",
      },
      {
        id: "p2",
        nome: "ELE-SALA-AUTOMACAO.dwg",
        tipo: "Elétrico",
        versao: "v1.4",
        dataAtualizacao: "2026-07-01",
        tamanho: "12.1 MB",
      },
      {
        id: "p3",
        nome: "MAR-SALA-PAINEL-TV.pdf",
        tipo: "Marcenaria",
        versao: "v3.0",
        dataAtualizacao: "2026-07-10",
        tamanho: "8.2 MB",
      },
    ],
    materiais: [
      {
        id: "m1",
        nome: "Porcelanato Portobello 120x120",
        quantidade: "180 m²",
        fornecedor: "Portobello S.A.",
        statusEntrega: "Entregue",
      },
      {
        id: "m2",
        nome: "Painel MDF Cumaru Naval",
        quantidade: "12 chapas",
        fornecedor: "Madeireira Formica",
        statusEntrega: "Entregue",
      },
      {
        id: "m3",
        nome: "Pendente Linear 300cm Warm",
        quantidade: "1 unid",
        fornecedor: "Lumini",
        statusEntrega: "Em Trânsito",
      },
    ],
    fornecedores: [
      {
        id: "for-1",
        empresa: "Portobello Shop Alphaville",
        especialidade: "Revestimentos Finos",
        responsavel: "Juliana Silva",
        telefone: "(11) 98765-4321",
        statusServico: "Concluído",
        valorContrato: 24800,
      },
      {
        id: "for-2",
        empresa: "Marcenaria Design Cumaru",
        especialidade: "Painéis e Mobiliário",
        responsavel: "Carlos Eduardo",
        telefone: "(11) 99123-8877",
        statusServico: "Em Execução",
        valorContrato: 38000,
      },
    ],
    pendencias: [
      {
        id: "pen-1",
        descricao: "Ajustar alinhamento da tabica de gesso no canto norte",
        prioridade: "Média",
        responsavel: "Gesseiro Lucas",
        status: "Em Andamento",
        prazo: "2026-08-02",
      },
      {
        id: "pen-2",
        descricao: "Substituir espelho de tomada arranhado",
        prioridade: "Baixa",
        responsavel: "Eletricista Viana",
        status: "Pendente",
        prazo: "2026-08-05",
      },
    ],
    cronograma: [
      {
        id: "cr-1",
        etapa: "Revestimentos de Piso & Rodapé",
        inicio: "2026-06-01",
        fim: "2026-07-15",
        progresso: 100,
        status: "Concluído",
      },
      {
        id: "cr-2",
        etapa: "Painéis e Mobiliário de Marcenaria",
        inicio: "2026-07-16",
        fim: "2026-08-10",
        progresso: 65,
        status: "Em Andamento",
      },
      {
        id: "cr-3",
        etapa: "Pintura Aveludada Final",
        inicio: "2026-08-11",
        fim: "2026-08-25",
        progresso: 0,
        status: "Não Iniciado",
      },
    ],
    historico: [
      {
        id: "h1",
        data: "2026-07-26 14:30",
        autor: "Eng. Ricardo Maia",
        acao: "Atualização de Status",
        detalhes: "Marcenaria avançou para 65% de conclusão.",
      },
      {
        id: "h2",
        data: "2026-07-22 09:15",
        autor: "Mestre Reinaldo",
        acao: "Checklist concluído",
        detalhes: "Rejuntamento epóxi inspecionado e aprovado.",
      },
    ],
  },
  {
    id: "cozinha",
    nome: "Cozinha & Ilha Gourmet",
    floor: "terreo",
    categoria: "Serviço & Gourmet",
    icon: Utensils,
    percentualConcluido: 62,
    statusObra: "Em Andamento",
    faseAtual: "Bancadas em Quartzo Calacatta & Armários",
    custoOrcado: 140000,
    custoRealizado: 112000,
    areaM2: 32,
    bannerFoto:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80",
    svgCoords: { x: 300, y: 180, width: 200, height: 180, labelX: 400, labelY: 270 },
    checklist: [
      {
        id: "cc1",
        task: "Pontos de água quente/fria e esgoto para lava-louças",
        feito: true,
        responsavel: "Encanador Mario",
      },
      {
        id: "cc2",
        task: "Infraestrutura de gás encanado e indução",
        feito: true,
        responsavel: "Técnico Gás",
      },
      {
        id: "cc3",
        task: "Bancada e ilha em Quartzo Calacatta assentes",
        feito: true,
        responsavel: "Marmoraria Elite",
      },
      {
        id: "cc4",
        task: "Montagem armários aéreos com LED embutido",
        feito: false,
        responsavel: "Marcenaria",
      },
      {
        id: "cc5",
        task: "Instalação da coifa de ilha Franke",
        feito: false,
        responsavel: "Eletricista Viana",
      },
    ],
    custos: [
      {
        id: "c-1",
        descricao: "Bancadas e Ilha em Quartzo Calacatta Gold",
        categoria: "Marmoraria",
        orcado: 45000,
        realizado: 42000,
      },
      {
        id: "c-2",
        descricao: "Armários sob medida com ferragens Blum",
        categoria: "Marcenaria",
        orcado: 55000,
        realizado: 48000,
      },
      {
        id: "c-3",
        descricao: "Cooktop Indução + Coifa Franke",
        categoria: "Eletros",
        orcado: 22000,
        realizado: 15000,
      },
    ],
    fotos: [
      {
        id: "f-c1",
        url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=500&auto=format&fit=crop&q=60",
        legenda: "Instalação das pedras de quartzo na ilha central",
        data: "2026-07-22",
        fase: "Marmoraria",
      },
    ],
    projetos: [
      {
        id: "p-c1",
        nome: "ARQ-COZINHA-LAYOUT-R03.pdf",
        tipo: "Arquitetônico",
        versao: "v3.0",
        dataAtualizacao: "2026-06-20",
        tamanho: "6.1 MB",
      },
      {
        id: "p-c2",
        nome: "HID-COZINHA-AGUA-ESGOTO.dwg",
        tipo: "Hidráulico",
        versao: "v2.0",
        dataAtualizacao: "2026-06-28",
        tamanho: "9.4 MB",
      },
      {
        id: "p-c3",
        nome: "MAR-COZINHA-DETALHAMENTO.pdf",
        tipo: "Marcenaria",
        versao: "v4.2",
        dataAtualizacao: "2026-07-12",
        tamanho: "14.2 MB",
      },
    ],
    materiais: [
      {
        id: "m-c1",
        nome: "Chapas Quartzo Calacatta Gold 20mm",
        quantidade: "3 chapas",
        fornecedor: "Marmoraria Elite",
        statusEntrega: "Entregue",
      },
      {
        id: "m-c2",
        nome: "Cuba Inox Franke Undermount 70cm",
        quantidade: "1 unid",
        fornecedor: "Franke Brasil",
        statusEntrega: "Entregue",
      },
      {
        id: "m-c3",
        nome: "Torneira Monocomando Dourada Deca",
        quantidade: "1 unid",
        fornecedor: "Deca Direct",
        statusEntrega: "Entregue",
      },
    ],
    fornecedores: [
      {
        id: "f-for-1",
        empresa: "Marmoraria Elite Prime",
        especialidade: "Quartzo e Mármores",
        responsavel: "Valdir Ramos",
        telefone: "(11) 97654-3210",
        statusServico: "Concluído",
        valorContrato: 42000,
      },
      {
        id: "f-for-2",
        empresa: "Franke Electrodomésticos",
        especialidade: "Coifas e Inox",
        responsavel: "Suporte Técnico",
        telefone: "0800-770-3726",
        statusServico: "Em Execução",
        valorContrato: 15000,
      },
    ],
    pendencias: [
      {
        id: "pen-c1",
        descricao: "Realizar furação da torneira monocomando na cuba de inox",
        prioridade: "Alta",
        responsavel: "Marmoraria Elite",
        status: "Pendente",
        prazo: "2026-07-30",
      },
    ],
    cronograma: [
      {
        id: "cr-c1",
        etapa: "Instalações de Água, Gás e Esgoto",
        inicio: "2026-05-10",
        fim: "2026-05-25",
        progresso: 100,
        status: "Concluído",
      },
      {
        id: "cr-c2",
        etapa: "Bancadas de Quartzo e Cuba Esculpida",
        inicio: "2026-06-16",
        fim: "2026-07-25",
        progresso: 90,
        status: "Em Andamento",
      },
      {
        id: "cr-c3",
        etapa: "Armários e Marcenaria sob medida",
        inicio: "2026-07-26",
        fim: "2026-08-20",
        progresso: 30,
        status: "Em Andamento",
      },
    ],
    historico: [
      {
        id: "hc1",
        data: "2026-07-25 10:00",
        autor: "Eng. Ricardo Maia",
        acao: "Inspeção de Marmoraria",
        detalhes: "Pedras instaladas sem desníveis. Liberação para marcenaria.",
      },
    ],
  },
  {
    id: "banheiros",
    nome: "Banheiro Social & Lavabo",
    floor: "terreo",
    categoria: "Área Molhada / Banho",
    icon: Bath,
    percentualConcluido: 85,
    statusObra: "Em Andamento",
    faseAtual: "Instalação de Louças & Metais Finos Deca",
    custoOrcado: 45000,
    custoRealizado: 38000,
    areaM2: 12,
    bannerFoto:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80",
    svgCoords: { x: 520, y: 180, width: 140, height: 100, labelX: 590, labelY: 230 },
    checklist: [
      {
        id: "cb1",
        task: "Impermeabilização e teste estanqueidade 72h",
        feito: true,
        responsavel: "Eng. Rodrigo",
      },
      {
        id: "cb2",
        task: "Nicho em Quartzolit e porcelanato assentado",
        feito: true,
        responsavel: "Pedreiro Reinaldo",
      },
      {
        id: "cb3",
        task: "Chuveiro de teto e duchas higiênicas instaladas",
        feito: true,
        responsavel: "Encanador Mario",
      },
      {
        id: "cb4",
        task: "Box de vidro temperado 10mm instalado",
        feito: false,
        responsavel: "Vidraçaria",
      },
    ],
    custos: [
      {
        id: "cb-1",
        descricao: "Porcelanato Biancogres 90x90 Calacatta",
        categoria: "Revestimento",
        orcado: 12000,
        realizado: 11500,
      },
      {
        id: "cb-2",
        descricao: "Metais Dourados Deca + Duchas Teto",
        categoria: "Metais",
        orcado: 18000,
        realizado: 16500,
      },
    ],
    fotos: [
      {
        id: "fb-1",
        url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&auto=format&fit=crop&q=60",
        legenda: "Bancada esculpida com torneiras monocomando",
        data: "2026-07-25",
        fase: "Metais",
      },
    ],
    projetos: [
      {
        id: "pb-1",
        nome: "HID-BANHEIRO-MASTER-PONTOS.pdf",
        tipo: "Hidráulico",
        versao: "v2.0",
        dataAtualizacao: "2026-06-18",
        tamanho: "4.1 MB",
      },
    ],
    materiais: [
      {
        id: "mb-1",
        nome: "Bacia Sanitária Monobloco Kohler",
        quantidade: "2 unid",
        fornecedor: "Kohler Brasil",
        statusEntrega: "Entregue",
      },
    ],
    fornecedores: [
      {
        id: "fb-for-1",
        empresa: "Deca Oficial Direct",
        especialidade: "Metais e Louças Sanitárias",
        responsavel: "Camila Andrade",
        telefone: "(11) 98112-9900",
        statusServico: "Concluído",
        valorContrato: 16500,
      },
    ],
    pendencias: [
      {
        id: "pen-b1",
        descricao: "Instalar espelho com iluminação LED camarim",
        prioridade: "Média",
        responsavel: "Vidraçaria",
        status: "Em Andamento",
        prazo: "2026-08-03",
      },
    ],
    cronograma: [
      {
        id: "cr-b1",
        etapa: "Impermeabilização e Testes",
        inicio: "2026-05-01",
        fim: "2026-05-15",
        progresso: 100,
        status: "Concluído",
      },
      {
        id: "cr-b2",
        etapa: "Louças, Metais e Espelhos",
        inicio: "2026-07-15",
        fim: "2026-07-30",
        progresso: 85,
        status: "Em Andamento",
      },
    ],
    historico: [
      {
        id: "hb1",
        data: "2026-07-25 16:00",
        autor: "Encanador Mario",
        acao: "Teste de Pressão",
        detalhes: "Teste de pressurização executado em 25 mca sem vazamentos.",
      },
    ],
  },
  {
    id: "lavanderia",
    nome: "Lavanderia & Serviço",
    floor: "terreo",
    categoria: "Serviço",
    icon: Shirt,
    percentualConcluido: 88,
    statusObra: "Em Andamento",
    faseAtual: "Instalação do Aquecedor Rinnai & Varal Elétrico",
    custoOrcado: 35000,
    custoRealizado: 31000,
    areaM2: 14,
    bannerFoto:
      "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=800&auto=format&fit=crop&q=80",
    svgCoords: { x: 520, y: 290, width: 140, height: 70, labelX: 590, labelY: 325 },
    checklist: [
      {
        id: "cl1",
        task: "Impermeabilização do piso e ralos executada",
        feito: true,
        responsavel: "Eng. Rodrigo",
      },
      {
        id: "cl2",
        task: "Bancada em Granito São Gabriel instalada",
        feito: true,
        responsavel: "Marmoraria",
      },
      {
        id: "cl3",
        task: "Varal elétrico automatizado instalado no gesso",
        feito: true,
        responsavel: "Eletricista Viana",
      },
      {
        id: "cl4",
        task: "Instalação do aquecedor a gás Rinnai 35L",
        feito: false,
        responsavel: "Técnico Rinnai",
      },
    ],
    custos: [
      {
        id: "cl-1",
        descricao: "Bancada e Tanque Esculpido Granito",
        categoria: "Marmoraria",
        orcado: 9000,
        realizado: 8500,
      },
      {
        id: "cl-2",
        descricao: "Armários sob medida MDF Rattan",
        categoria: "Marcenaria",
        orcado: 15000,
        realizado: 14000,
      },
    ],
    fotos: [
      {
        id: "fl-1",
        url: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=500&auto=format&fit=crop&q=60",
        legenda: "Lavanderia com tanque e móveis planejados",
        data: "2026-07-18",
        fase: "Montagem",
      },
    ],
    projetos: [
      {
        id: "pl-1",
        nome: "HID-LAVANDERIA-AQUECEDOR.pdf",
        tipo: "Hidráulico",
        versao: "v1.2",
        dataAtualizacao: "2026-06-05",
        tamanho: "2.8 MB",
      },
    ],
    materiais: [
      {
        id: "ml-1",
        nome: "Aquecedor a Gás Rinnai REU-280",
        quantidade: "1 unid",
        fornecedor: "Rinnai Brasil",
        statusEntrega: "Entregue",
      },
    ],
    fornecedores: [
      {
        id: "fl-for-1",
        empresa: "Rinnai Aquecedores SP",
        especialidade: "Sistemas de Aquecimento a Gás",
        responsavel: "Eng. Marcos",
        telefone: "(11) 96432-1100",
        statusServico: "Em Execução",
        valorContrato: 8500,
      },
    ],
    pendencias: [
      {
        id: "pen-l1",
        descricao: "Instalar duto de exaustão de inox do aquecedor",
        prioridade: "Alta",
        responsavel: "Técnico Rinnai",
        status: "Em Andamento",
        prazo: "2026-07-31",
      },
    ],
    cronograma: [
      {
        id: "cr-l1",
        etapa: "Instalações de Gás e Aquecedor",
        inicio: "2026-05-15",
        fim: "2026-06-10",
        progresso: 100,
        status: "Concluído",
      },
    ],
    historico: [
      {
        id: "hl1",
        data: "2026-07-18 11:30",
        autor: "Eletricista Viana",
        acao: "Instalação de Varal",
        detalhes: "Varal automatizado com controle por rádio frequência instalado no teto.",
      },
    ],
  },
  {
    id: "garagem",
    nome: "Garagem & Estação EV 22kW",
    floor: "terreo",
    categoria: "Acesso / Externa",
    icon: Car,
    percentualConcluido: 92,
    statusObra: "Concluído",
    faseAtual: "Wallbox EV Ativo & Piso Epóxi Finalizado",
    custoOrcado: 60000,
    custoRealizado: 54000,
    areaM2: 52,
    bannerFoto:
      "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&auto=format&fit=crop&q=80",
    svgCoords: { x: 40, y: 40, width: 240, height: 120, labelX: 160, labelY: 100 },
    checklist: [
      {
        id: "cg1",
        task: "Piso em Concreto Polido com Epóxi",
        feito: true,
        responsavel: "Pisos Industriais",
      },
      {
        id: "cg2",
        task: "Infraestrutura trifásica para Wallbox",
        feito: true,
        responsavel: "Eletricista Viana",
      },
      {
        id: "cg3",
        task: "Instalação Wallbox Volvo 22kW",
        feito: true,
        responsavel: "Técnico EV Charge",
      },
      {
        id: "cg4",
        task: "Portão basculante automatizado",
        feito: true,
        responsavel: "Serralheria",
      },
    ],
    custos: [
      {
        id: "cg-1",
        descricao: "Piso Epóxi Autonivelante Resistent",
        categoria: "Pisos",
        orcado: 20000,
        realizado: 19000,
      },
      {
        id: "cg-2",
        descricao: "Wallbox Carregador Elétrico 22kW",
        categoria: "Elétrica",
        orcado: 15000,
        realizado: 13500,
      },
    ],
    fotos: [
      {
        id: "fg-1",
        url: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=500&auto=format&fit=crop&q=60",
        legenda: "Piso epóxi com demarcação de vagas e Wallbox",
        data: "2026-07-15",
        fase: "Final",
      },
    ],
    projetos: [
      {
        id: "pg-1",
        nome: "ELE-GARAGEM-EV-WALLBOX.pdf",
        tipo: "Elétrico",
        versao: "v2.0",
        dataAtualizacao: "2026-05-30",
        tamanho: "3.5 MB",
      },
    ],
    materiais: [
      {
        id: "mg-1",
        nome: "Wallbox EV 22kW Type 2 Volvo",
        quantidade: "1 unid",
        fornecedor: "Volvo Accessories",
        statusEntrega: "Entregue",
      },
    ],
    fornecedores: [
      {
        id: "fg-for-1",
        empresa: "EV Charge Solutions Brasil",
        especialidade: "Carregadores Elétricos High-Power",
        responsavel: "Eng. Bruno",
        telefone: "(11) 97777-2211",
        statusServico: "Concluído",
        valorContrato: 13500,
      },
    ],
    pendencias: [],
    cronograma: [
      {
        id: "cr-g1",
        etapa: "Concretagem e Epóxi",
        inicio: "2026-05-01",
        fim: "2026-05-20",
        progresso: 100,
        status: "Concluído",
      },
    ],
    historico: [
      {
        id: "hg1",
        data: "2026-07-15 15:00",
        autor: "Técnico EV Charge",
        acao: "Comissionamento EV",
        detalhes: "Wallbox testado com carga trifásica de 32A sem superaquecimento.",
      },
    ],
  },
  {
    id: "quartos",
    nome: "Suíte Master & Dormitórios",
    floor: "superior",
    categoria: "Área Íntima",
    icon: BedDouble,
    percentualConcluido: 70,
    statusObra: "Em Andamento",
    faseAtual: "Montagem do Closet & Iluminação Embutida",
    custoOrcado: 110000,
    custoRealizado: 88000,
    areaM2: 65,
    bannerFoto:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&auto=format&fit=crop&q=80",
    svgCoords: { x: 40, y: 40, width: 320, height: 200, labelX: 200, labelY: 140 },
    checklist: [
      {
        id: "cq1",
        task: "Piso Vinílico Tarkett colado",
        feito: true,
        responsavel: "Instalador Tarkett",
      },
      {
        id: "cq2",
        task: "Cortineiro iluminado em gesso executado",
        feito: true,
        responsavel: "Gesseiro Lucas",
      },
      {
        id: "cq3",
        task: "Pintura acrílica aveludada Suvinil",
        feito: true,
        responsavel: "Pintor Claudio",
      },
      { id: "cq4", task: "Montagem do closet sob medida", feito: false, responsavel: "Marcenaria" },
    ],
    custos: [
      {
        id: "cq-1",
        descricao: "Piso Vinílico Tarkett Amadeirado",
        categoria: "Pisos",
        orcado: 22000,
        realizado: 21500,
      },
      {
        id: "cq-2",
        descricao: "Closet Integrado com LED embutido",
        categoria: "Marcenaria",
        orcado: 58000,
        realizado: 48000,
      },
    ],
    fotos: [
      {
        id: "fq-1",
        url: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=500&auto=format&fit=crop&q=60",
        legenda: "Suíte Master com vinílico instalado",
        data: "2026-07-21",
        fase: "Pisos",
      },
    ],
    projetos: [
      {
        id: "pq-1",
        nome: "ARQ-SUITE-MASTER-LAYOUT.pdf",
        tipo: "Arquitetônico",
        versao: "v2.0",
        dataAtualizacao: "2026-06-10",
        tamanho: "5.2 MB",
      },
      {
        id: "pq-2",
        nome: "MAR-CLOSET-INTEGRADO.pdf",
        tipo: "Marcenaria",
        versao: "v3.1",
        dataAtualizacao: "2026-07-05",
        tamanho: "11.0 MB",
      },
    ],
    materiais: [
      {
        id: "mq-1",
        nome: "Piso Vinílico Tarkett Cumaru",
        quantidade: "120 m²",
        fornecedor: "Tarkett Brasil",
        statusEntrega: "Entregue",
      },
    ],
    fornecedores: [
      {
        id: "fq-for-1",
        empresa: "Tarkett Pisos e Vinílicos",
        especialidade: "Revestimentos Vinílicos Acústicos",
        responsavel: "Sérgio Mendes",
        telefone: "(11) 95544-3322",
        statusServico: "Concluído",
        valorContrato: 21500,
      },
    ],
    pendencias: [
      {
        id: "pen-q1",
        descricao: "Ajustar duto de dreno do Ar Condicionado no quarto 2",
        prioridade: "Média",
        responsavel: "Equipe Climatização",
        status: "Em Andamento",
        prazo: "2026-08-01",
      },
    ],
    cronograma: [
      {
        id: "cr-q1",
        etapa: "Piso Vinílico e Rodapés",
        inicio: "2026-06-20",
        fim: "2026-07-10",
        progresso: 100,
        status: "Concluído",
      },
      {
        id: "cr-q2",
        etapa: "Montagem do Closet Master e Cabeceira",
        inicio: "2026-07-11",
        fim: "2026-08-10",
        progresso: 50,
        status: "Em Andamento",
      },
    ],
    historico: [
      {
        id: "hq1",
        data: "2026-07-21 17:20",
        autor: "Pintor Claudio",
        acao: "Pintura Aveludada",
        detalhes: "Segunda demão de tintas acrílicas concluída na Suíte.",
      },
    ],
  },
  {
    id: "area_gourmet",
    nome: "Área Gourmet & Varanda Externa",
    floor: "externa",
    categoria: "Lazer / Social",
    icon: Flame,
    percentualConcluido: 55,
    statusObra: "Aguardando Material",
    faseAtual: "Montagem da Parrilla Inox & Fechamento Glass",
    custoOrcado: 85000,
    custoRealizado: 62000,
    areaM2: 42,
    bannerFoto:
      "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=800&auto=format&fit=crop&q=80",
    svgCoords: { x: 40, y: 220, width: 260, height: 140, labelX: 170, labelY: 290 },
    checklist: [
      {
        id: "cag1",
        task: "Churrasqueira Scheer automatizada assentada",
        feito: true,
        responsavel: "Scheer Churrasqueiras",
      },
      {
        id: "cag2",
        task: "Bancada em Granito Escovado Via Lactea",
        feito: true,
        responsavel: "Marmoraria",
      },
      {
        id: "cag3",
        task: "Instalação da chopeira 2 bicos e cervejeira",
        feito: false,
        responsavel: "Eletricista Viana",
      },
      {
        id: "cag4",
        task: "Fechamento em vidro sistema Reiki",
        feito: false,
        responsavel: "Vidraçaria",
      },
    ],
    custos: [
      {
        id: "cag-1",
        descricao: "Churrasqueira Inox Scheer Parrilla",
        categoria: "Equipamentos",
        orcado: 28000,
        realizado: 28000,
      },
      {
        id: "cag-2",
        descricao: "Fechamento de Sacada Reiki 10mm",
        categoria: "Vidros",
        orcado: 25000,
        realizado: 18000,
      },
    ],
    fotos: [
      {
        id: "fag-1",
        url: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=500&auto=format&fit=crop&q=60",
        legenda: "Parrilla instalada na bancada escovada",
        data: "2026-07-23",
        fase: "Churrasqueira",
      },
    ],
    projetos: [
      {
        id: "pag-1",
        nome: "ARQ-GOURMET-VARANDA.pdf",
        tipo: "Arquitetônico",
        versao: "v2.2",
        dataAtualizacao: "2026-06-12",
        tamanho: "7.0 MB",
      },
    ],
    materiais: [
      {
        id: "mag-1",
        nome: "Churrasqueira Inox Scheer Parrilla",
        quantidade: "1 unid",
        fornecedor: "Scheer",
        statusEntrega: "Entregue",
      },
    ],
    fornecedores: [
      {
        id: "fag-for-1",
        empresa: "Scheer Churrasqueiras Premium",
        especialidade: "Parrillas e Exaustão Inox",
        responsavel: "Marcelo Scheer",
        telefone: "(11) 94433-8811",
        statusServico: "Concluído",
        valorContrato: 28000,
      },
    ],
    pendencias: [
      {
        id: "pen-ag1",
        descricao: "Conectar exaustor silencioso no duto de chaminé",
        prioridade: "Alta",
        responsavel: "Scheer Churrasqueiras",
        status: "Em Andamento",
        prazo: "2026-08-01",
      },
    ],
    cronograma: [
      {
        id: "cr-ag1",
        etapa: "Refratários e Exaustão",
        inicio: "2026-07-01",
        fim: "2026-07-28",
        progresso: 80,
        status: "Em Andamento",
      },
    ],
    historico: [
      {
        id: "hag1",
        data: "2026-07-23 18:00",
        autor: "Marcelo Scheer",
        acao: "Montagem da Parrilla",
        detalhes: "Inox 304 encaixado com sucesso na bancada de granito.",
      },
    ],
  },
  {
    id: "piscina",
    nome: "Piscina Aquecida & Deck Cumaru",
    floor: "externa",
    categoria: "Lazer / Aquático",
    icon: Waves,
    percentualConcluido: 80,
    statusObra: "Em Andamento",
    faseAtual: "Assentamento Hijau & Bomba de Calor",
    custoOrcado: 120000,
    custoRealizado: 102000,
    areaM2: 70,
    bannerFoto:
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800&auto=format&fit=crop&q=80",
    svgCoords: { x: 340, y: 200, width: 300, height: 160, labelX: 490, labelY: 280 },
    checklist: [
      {
        id: "cp1",
        task: "Escavação, armação e concretagem projetada",
        feito: true,
        responsavel: "Concrepiscina",
      },
      {
        id: "cp2",
        task: "Impermeabilização com argamassa polimérica",
        feito: true,
        responsavel: "Eng. Rodrigo",
      },
      {
        id: "cp3",
        task: "Assentamento de pedra verde Hijau 10x10",
        feito: true,
        responsavel: "Azulejista Antonio",
      },
      {
        id: "cp4",
        task: "Bomba de calor Rinnai conectada",
        feito: false,
        responsavel: "Técnico Piscinas",
      },
    ],
    custos: [
      {
        id: "cp-1",
        descricao: "Revestimento Pedra Hijau Vulcânica 10x10",
        categoria: "Revestimento",
        orcado: 32000,
        realizado: 31000,
      },
      {
        id: "cp-2",
        descricao: "Trocador de Calor Rinnai + Filtro Jacuzzi",
        categoria: "Maquinário",
        orcado: 28000,
        realizado: 26000,
      },
      {
        id: "cp-3",
        descricao: "Deck em Madeira Cumaru 100% Seca",
        categoria: "Madeira",
        orcado: 35000,
        realizado: 30000,
      },
    ],
    fotos: [
      {
        id: "fp-1",
        url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=500&auto=format&fit=crop&q=60",
        legenda: "Pedra Hijau na prainha e deck de madeira",
        data: "2026-07-22",
        fase: "Hijau",
      },
    ],
    projetos: [
      {
        id: "pp-1",
        nome: "HID-PISCINA-CASA-BOMBAS.pdf",
        tipo: "Hidráulico",
        versao: "v3.0",
        dataAtualizacao: "2026-06-01",
        tamanho: "8.4 MB",
      },
    ],
    materiais: [
      {
        id: "mp-1",
        nome: "Pedra Hijau Palimanan 10x10",
        quantidade: "110 m²",
        fornecedor: "Palimanan",
        statusEntrega: "Entregue",
      },
    ],
    fornecedores: [
      {
        id: "fp-for-1",
        empresa: "Palimanan Revestimentos Naturais",
        especialidade: "Pedras Vulcânicas de Importação",
        responsavel: "Fernanda Costa",
        telefone: "(11) 93322-1100",
        statusServico: "Concluído",
        valorContrato: 31000,
      },
    ],
    pendencias: [
      {
        id: "pen-p1",
        descricao: "Instalar transformador de segurança de 12V para leds RGBW",
        prioridade: "Alta",
        responsavel: "Eletricista Viana",
        status: "Em Andamento",
        prazo: "2026-07-31",
      },
    ],
    cronograma: [
      {
        id: "cr-p1",
        etapa: "Estrutura e Impermeabilização Hijau",
        inicio: "2026-04-10",
        fim: "2026-06-15",
        progresso: 100,
        status: "Concluído",
      },
      {
        id: "cr-p2",
        etapa: "Casa de Bombas e Deck de Madeira",
        inicio: "2026-06-16",
        fim: "2026-08-05",
        progresso: 75,
        status: "Em Andamento",
      },
    ],
    historico: [
      {
        id: "hp1",
        data: "2026-07-22 14:00",
        autor: "Eng. Rodrigo",
        acao: "Teste de Estanqueidade",
        detalhes: "Piscina manteve nível por 72h sem vazamentos no lençol.",
      },
    ],
  },
  {
    id: "jardim",
    nome: "Jardim & Paisagismo",
    floor: "externa",
    categoria: "Externa / Paisagismo",
    icon: Trees,
    percentualConcluido: 40,
    statusObra: "Em Andamento",
    faseAtual: "Preparação de Solo & Irrigação RainBird",
    custoOrcado: 45000,
    custoRealizado: 22000,
    areaM2: 120,
    bannerFoto:
      "https://images.unsplash.com/photo-1558904541-efa8c1968332?w=800&auto=format&fit=crop&q=80",
    svgCoords: { x: 40, y: 40, width: 600, height: 160, labelX: 340, labelY: 120 },
    checklist: [
      {
        id: "cj1",
        task: "Nivelamento de terra preta e adubação",
        feito: true,
        responsavel: "Equipe Paisagismo",
      },
      {
        id: "cj2",
        task: "Rede de irrigação RainBird automatizada",
        feito: true,
        responsavel: "RainBird Técnico",
      },
      {
        id: "cj3",
        task: "Plantio de Palmeira Bismarkia e Jabuticabeira",
        feito: false,
        responsavel: "Paisagista",
      },
      {
        id: "cj4",
        task: "Espetos de iluminação de solo 3000K",
        feito: false,
        responsavel: "Eletricista Viana",
      },
    ],
    custos: [
      {
        id: "cj-1",
        descricao: "Espécies Vegetais e Grama Esmeralda 300m²",
        categoria: "Paisagismo",
        orcado: 22000,
        realizado: 12000,
      },
      {
        id: "cj-2",
        descricao: "Sistema de Irrigação RainBird",
        categoria: "Automação",
        orcado: 12000,
        realizado: 10000,
      },
    ],
    fotos: [
      {
        id: "fj-1",
        url: "https://images.unsplash.com/photo-1558904541-efa8c1968332?w=500&auto=format&fit=crop&q=60",
        legenda: "Tubulações de irrigação automatizada",
        data: "2026-07-24",
        fase: "Terraplenagem",
      },
    ],
    projetos: [
      {
        id: "pj-1",
        nome: "PAISAGISMO-ILUMINACAO-EXTERNA.pdf",
        tipo: "Arquitetônico",
        versao: "v1.1",
        dataAtualizacao: "2026-06-25",
        tamanho: "12.5 MB",
      },
    ],
    materiais: [
      {
        id: "mj-1",
        nome: "Grama Esmeralda em Paletes",
        quantidade: "300 m²",
        fornecedor: "Gramas Brasil",
        statusEntrega: "Em Trânsito",
      },
    ],
    fornecedores: [
      {
        id: "fj-for-1",
        empresa: "RainBird Sistemas de Irrigação",
        especialidade: "Automação com Sensor de Chuva",
        responsavel: "Técnico Lucas",
        telefone: "(11) 92211-4433",
        statusServico: "Concluído",
        valorContrato: 10000,
      },
    ],
    pendencias: [
      {
        id: "pen-j1",
        descricao: "Aguardar entrega das Palmeiras adultas por guindaste",
        prioridade: "Média",
        responsavel: "Viveiro Verde",
        status: "Pendente",
        prazo: "2026-08-08",
      },
    ],
    cronograma: [
      {
        id: "cr-j1",
        etapa: "Irrigação e Drenagem",
        inicio: "2026-07-10",
        fim: "2026-07-26",
        progresso: 90,
        status: "Em Andamento",
      },
      {
        id: "cr-j2",
        etapa: "Plantio e Gramado",
        inicio: "2026-07-27",
        fim: "2026-08-15",
        progresso: 10,
        status: "Não Iniciado",
      },
    ],
    historico: [
      {
        id: "hj1",
        data: "2026-07-24 16:30",
        autor: "Paisagista Juliana",
        acao: "Teste RainBird",
        detalhes: "Controlador acionou os 4 setores de gotejamento por app Wi-Fi.",
      },
    ],
  },
];

export function PlantaBaixaInterativaPage() {
  const [mainTab, setMainTab] = useState<"ia_pdf" | "vetorial">("ia_pdf");
  const [roomsData, setRoomsData] = useState<PlantaRoomData[]>(INITIAL_PLANTA_DATA);
  const [selectedFloor, setSelectedFloor] = useState<FloorLevel>("terreo");
  const [activeRoomId, setActiveRoomId] = useState<RoomId | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [activeDrawerTab, setActiveDrawerTab] = useState<string>("status");

  // Zoom & Display Controls
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [showBadges, setShowBadges] = useState<boolean>(true);
  const [previewPhotoUrl, setPreviewPhotoUrl] = useState<string | null>(null);

  // Active Room Object
  const activeRoom = useMemo(() => {
    if (!activeRoomId) return null;
    return roomsData.find((r) => r.id === activeRoomId) || null;
  }, [roomsData, activeRoomId]);

  // Filtered rooms by selected floor
  const visibleRooms = useMemo(() => {
    if (selectedFloor === "todos") return roomsData;
    return roomsData.filter((r) => r.floor === selectedFloor);
  }, [roomsData, selectedFloor]);

  // Global Sync Calculations
  const globalProgress = Math.round(
    roomsData.reduce((acc, r) => acc + r.percentualConcluido, 0) / roomsData.length,
  );
  const totalSpent = roomsData.reduce((acc, r) => acc + r.custoRealizado, 0);
  const totalBudget = roomsData.reduce((acc, r) => acc + r.custoOrcado, 0);
  const totalPendencias = roomsData.reduce(
    (acc, r) => acc + r.pendencias.filter((p) => p.status !== "Resolvido").length,
    0,
  );

  // HANDLER: Open drawer when a room on SVG plan or list is clicked
  const handleOpenRoomDetails = (roomId: RoomId) => {
    setActiveRoomId(roomId);
    setIsSheetOpen(true);
  };

  // HANDLER: Toggle Checklist item inside side panel (Auto Synchronized!)
  const handleToggleChecklist = (taskId: string) => {
    if (!activeRoomId) return;

    setRoomsData((prev) =>
      prev.map((r) => {
        if (r.id !== activeRoomId) return r;
        const updatedChecklist = r.checklist.map((c) =>
          c.id === taskId ? { ...c, feito: !c.feito } : c,
        );
        const doneCount = updatedChecklist.filter((c) => c.feito).length;
        const total = updatedChecklist.length;
        const newProgress = Math.round((doneCount / total) * 100);

        return {
          ...r,
          checklist: updatedChecklist,
          percentualConcluido: newProgress,
          historico: [
            {
              id: `h-${Date.now()}`,
              data: new Date().toISOString().replace("T", " ").substring(0, 16),
              autor: "Eng. Responsável",
              acao: "Checklist Atualizado",
              detalhes: `Tarefa do checklist alterada. Novo progresso: ${newProgress}%`,
            },
            ...r.historico,
          ],
        };
      }),
    );
    toast.success("Checklist atualizado! Planta baixa sincronizada em tempo real.");
  };

  // HANDLER: Add new checklist task
  const handleAddChecklistTask = (taskText: string) => {
    if (!activeRoomId || !taskText.trim()) return;

    setRoomsData((prev) =>
      prev.map((r) => {
        if (r.id !== activeRoomId) return r;
        return {
          ...r,
          checklist: [
            ...r.checklist,
            { id: `c-${Date.now()}`, task: taskText, feito: false, responsavel: "Equipe da Obra" },
          ],
        };
      }),
    );
    toast.success("Nova tarefa adicionada ao checklist!");
  };

  // HANDLER: Update Room Status & Progress Slider (Auto Synchronized!)
  const handleUpdateRoomStatus = (
    newStatus: "Concluído" | "Em Andamento" | "Aguardando Material" | "Em Vistoria",
    newProgress: number,
  ) => {
    if (!activeRoomId) return;

    setRoomsData((prev) =>
      prev.map((r) => {
        if (r.id !== activeRoomId) return r;
        return {
          ...r,
          statusObra: newStatus,
          percentualConcluido: newProgress,
          historico: [
            {
              id: `h-${Date.now()}`,
              data: new Date().toISOString().replace("T", " ").substring(0, 16),
              autor: "Eng. Responsável",
              acao: "Status do Ambiente Sincronizado",
              detalhes: `Status alterado para "${newStatus}" (${newProgress}% concluído)`,
            },
            ...r.historico,
          ],
        };
      }),
    );
    toast.success(`Planta Baixa Sincronizada! ${activeRoom?.nome} atualizado.`);
  };

  // Helper color function based on room completion/status
  const getRoomFillColor = (room: PlantaRoomData) => {
    if (room.statusObra === "Concluído" || room.percentualConcluido >= 90) {
      return "fill-emerald-500/20 stroke-emerald-500 hover:fill-emerald-500/35";
    }
    if (room.statusObra === "Aguardando Material") {
      return "fill-amber-500/25 stroke-amber-500 hover:fill-amber-500/40";
    }
    if (room.percentualConcluido < 50) {
      return "fill-amber-600/20 stroke-amber-500 hover:fill-amber-600/35";
    }
    return "fill-amber-500/20 stroke-amber-500 hover:fill-amber-500/35";
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "Concluído":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/40";
      case "Aguardando Material":
        return "bg-amber-500/20 text-amber-400 border-amber-500/40";
      case "Em Vistoria":
        return "bg-cyan-500/20 text-cyan-400 border-cyan-500/40";
      default:
        return "bg-amber-500/20 text-amber-400 border-amber-500/40";
    }
  };

  return (
    <PageShell
      title="Planta Baixa Interativa · Sincronização 360°"
      subtitle="Mapa vetorial arquitetônico da obra com atualização em tempo real. Clique em qualquer cômodo no projeto para abrir o painel lateral sincronizado."
      actions={
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              toast.info("Exportando planta baixa arquitetônica em alta resolução...");
              setTimeout(() => {
                toast.success("Planta Baixa em PDF com pranchas exportada com sucesso!");
              }, 1200);
            }}
            className="rounded-xl h-9 text-xs gap-1.5 border-border/60 hover:bg-muted/40 cursor-pointer"
          >
            <Download className="h-4 w-4 text-amber-500" /> Exportar Prancha PDF
          </Button>

          <Button
            size="sm"
            onClick={() => {
              toast.success("Sincronização com BIM / CAD ativada! Dados atualizados.");
            }}
            className="rounded-xl h-9 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm gap-1.5 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" /> Sincronizar Tudo
          </Button>
        </div>
      }
    >
      {/* TOP KPI OVERVIEW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Progresso da Planta"
          value={`${globalProgress}%`}
          isPositive={true}
          sub="Prontidão média de todos os ambientes"
          bar={globalProgress}
          icon={Layers}
          tone="emerald"
        />
        <KpiCard
          label="Ambientes no Projeto"
          value={`${roomsData.length} Cômodos`}
          sub={`${roomsData.filter((r) => r.statusObra === "Concluído").length} concluídos · ${roomsData.filter((r) => r.statusObra === "Em Andamento").length} em andamento`}
          icon={Home}
          tone="gold"
        />
        <KpiCard
          label="Investimento Mapeado"
          value={`R$ ${(totalSpent / 1000).toFixed(1)}k`}
          sub={`Total orçado: R$ ${(totalBudget / 1000).toFixed(1)}k`}
          icon={DollarSign}
          tone="emerald"
        />
        <KpiCard
          label="Pendências no Canteiro"
          value={`${totalPendencias} Alertas`}
          sub="Necessitam de ação ou fiscalização"
          icon={AlertTriangle}
          tone="amber"
        />
      </div>

      {/* PRIMARY MODE TABS: IA PDF ANALYZER vs 2D VECTOR VIEW */}
      <GlassCard className="p-1.5 flex items-center gap-2 border-amber-500/30 bg-muted/20">
        <button
          onClick={() => setMainTab("ia_pdf")}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            mainTab === "ia_pdf"
              ? "bg-amber-500 text-slate-950 shadow-md font-extrabold"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
          }`}
        >
          <Sparkles className="h-4 w-4" />
          <span>Upload PDF & IA Tijolinho (Cômodos e Precificação)</span>
          <Badge
            variant="secondary"
            className={`text-[10px] px-2 py-0 ${
              mainTab === "ia_pdf"
                ? "bg-slate-950/20 text-slate-950 font-black"
                : "bg-amber-500/15 text-amber-500"
            }`}
          >
            IA Ativa
          </Badge>
        </button>

        <button
          onClick={() => setMainTab("vetorial")}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            mainTab === "vetorial"
              ? "bg-amber-500 text-slate-950 shadow-md font-extrabold"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
          }`}
        >
          <Layers className="h-4 w-4" />
          <span>Navegador Vetorial 2D da Planta Baixa</span>
        </button>
      </GlassCard>

      {mainTab === "ia_pdf" ? (
        <PlantaPdfAnalyzer
          onSyncWithPlanta={(detectedRooms) => {
            toast.success("Cômodos e itens do Tijolinho IA sincronizados com a planta vetorial!");
            setMainTab("vetorial");
          }}
        />
      ) : (
        <>
          {/* FLOOR SELECTOR & DISPLAY TOGGLES */}
          <GlassCard className="p-3 flex flex-col md:flex-row items-center justify-between gap-3">
            {/* Floor Level Switcher */}
            <div className="flex items-center gap-1.5 bg-muted/30 p-1 rounded-2xl border border-border/50 w-full md:w-auto overflow-x-auto">
              {[
                { id: "terreo", label: "Pavimento Térreo", icon: Home },
                { id: "superior", label: "Pavimento Superior", icon: Layers },
                { id: "externa", label: "Área Externa & Lazer", icon: Trees },
                { id: "todos", label: "Visão Geral Completa", icon: Eye },
              ].map((fl) => {
                const Icon = fl.icon;
                const isSelected = selectedFloor === fl.id;
                return (
                  <button
                    key={fl.id}
                    onClick={() => setSelectedFloor(fl.id as FloorLevel)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? "bg-amber-500 text-slate-950 shadow-md font-bold"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {fl.label}
                  </button>
                );
              })}
            </div>

            {/* Zoom & View Controls */}
            <div className="flex items-center gap-2 w-full md:w-auto justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowBadges(!showBadges)}
                className={`rounded-xl text-xs h-8 gap-1.5 border-border/50 ${
                  showBadges
                    ? "bg-amber-500/10 text-amber-500 border-amber-500/30"
                    : "text-muted-foreground"
                }`}
              >
                <Sliders className="h-3.5 w-3.5" />
                {showBadges ? "Ocultar Badges" : "Exibir Badges"}
              </Button>

              <div className="flex items-center gap-1 bg-muted/30 p-1 rounded-xl border border-border/50">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setZoomLevel((z) => Math.max(0.8, z - 0.1))}
                  className="h-7 w-7 rounded-lg text-muted-foreground hover:text-foreground"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </Button>
                <span className="text-[10px] font-mono font-bold px-1.5 text-muted-foreground min-w-[40px] text-center">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setZoomLevel((z) => Math.min(1.4, z + 0.1))}
                  className="h-7 w-7 rounded-lg text-muted-foreground hover:text-foreground"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setZoomLevel(1)}
                  className="h-7 w-7 rounded-lg text-muted-foreground hover:text-foreground"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </GlassCard>

          {/* PLANTA BAIXA CANVAS / INTERACTIVE VECTOR SVG */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Interactive Floor Plan Area (3 cols) */}
            <GlassCard className="lg:col-span-3 p-4 sm:p-6 space-y-4 relative overflow-hidden min-h-[500px] flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-border/40 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <h3 className="text-sm font-bold tracking-wide uppercase text-foreground flex items-center gap-1.5">
                    Planta Baixa Interativa ·{" "}
                    <span className="text-amber-500 font-mono">
                      {selectedFloor === "terreo"
                        ? "Pavimento Térreo"
                        : selectedFloor === "superior"
                          ? "Pavimento Superior"
                          : selectedFloor === "externa"
                            ? "Área Externa & Lazer"
                            : "Todos os Ambientes"}
                    </span>
                  </h3>
                </div>
                <span className="text-xs text-muted-foreground font-mono">
                  💡 Clique em qualquer cômodo para abrir o painel lateral
                </span>
              </div>

              {/* SVG FLOOR PLAN CONTAINER */}
              <div className="relative w-full overflow-auto rounded-2xl bg-slate-950/80 border border-border/60 p-4 sm:p-8 flex items-center justify-center min-h-[420px]">
                {/* Grid Pattern Background */}
                <div
                  className="absolute inset-0 opacity-10 pointer-events-none"
                  style={{
                    backgroundImage: `radial-gradient(#f59e0b 1px, transparent 1px)`,
                    backgroundSize: "20px 20px",
                  }}
                />

                <div
                  className="transition-transform duration-300 ease-out origin-center w-full flex justify-center"
                  style={{ transform: `scale(${zoomLevel})` }}
                >
                  <svg
                    viewBox="0 0 680 400"
                    className="w-full max-w-[700px] h-auto drop-shadow-2xl select-none"
                  >
                    {/* SVG DEFS FOR PATTERNS AND GRADIENTS */}
                    <defs>
                      <pattern
                        id="grid-pattern"
                        width="20"
                        height="20"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 20 0 L 0 0 0 20"
                          fill="none"
                          stroke="rgba(255,255,255,0.05)"
                          strokeWidth="0.5"
                        />
                      </pattern>

                      <linearGradient id="wallGradient" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#334155" />
                        <stop offset="100%" stopColor="#1e293b" />
                      </linearGradient>
                    </defs>

                    {/* Outer House Boundary / Property Line */}
                    <rect
                      x="20"
                      y="20"
                      width="640"
                      height="360"
                      rx="16"
                      fill="none"
                      stroke="#475569"
                      strokeWidth="2"
                      strokeDasharray="6 6"
                    />

                    {/* Compass Rose */}
                    <g transform="translate(620, 50)" className="opacity-40">
                      <circle r="16" fill="none" stroke="#f59e0b" strokeWidth="1" />
                      <path d="M 0 -12 L 4 0 L 0 12 L -4 0 Z" fill="#f59e0b" />
                      <text
                        x="0"
                        y="-15"
                        textAnchor="middle"
                        fill="#f59e0b"
                        fontSize="9"
                        fontWeight="bold"
                      >
                        N
                      </text>
                    </g>

                    {/* RENDER VISIBLE ROOMS AS INTERACTIVE SVG POLYGONS / RECTS */}
                    {visibleRooms.map((room) => {
                      const { x, y, width, height, labelX, labelY } = room.svgCoords;
                      const isHovered = activeRoomId === room.id;
                      const Icon = room.icon;

                      return (
                        <g
                          key={room.id}
                          onClick={() => handleOpenRoomDetails(room.id)}
                          className="cursor-pointer group transition-all duration-200"
                        >
                          {/* Room Area Rectangle */}
                          <rect
                            x={x}
                            y={y}
                            width={width}
                            height={height}
                            rx="12"
                            className={`transition-all duration-300 stroke-2 ${getRoomFillColor(
                              room,
                            )} ${
                              isHovered
                                ? "stroke-amber-400 stroke-[3px] fill-amber-500/30 shadow-2xl"
                                : ""
                            }`}
                          />

                          {/* Wall Thickness Outer Line */}
                          <rect
                            x={x - 2}
                            y={y - 2}
                            width={width + 4}
                            height={height + 4}
                            rx="14"
                            fill="none"
                            stroke="#334155"
                            strokeWidth="2"
                            className="opacity-60"
                          />

                          {/* Doors/Windows Indicators */}
                          <line
                            x1={x + width / 2 - 15}
                            y1={y}
                            x2={x + width / 2 + 15}
                            y2={y}
                            stroke="#0ea5e9"
                            strokeWidth="3"
                          />

                          {/* Center Room Info */}
                          <foreignObject
                            x={x}
                            y={y}
                            width={width}
                            height={height}
                            className="pointer-events-none"
                          >
                            <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center space-y-1">
                              <div className="flex items-center justify-center gap-1.5">
                                <Icon className="h-4 w-4 text-amber-400 shrink-0" />
                                <span className="text-xs font-bold text-foreground drop-shadow leading-tight">
                                  {room.nome}
                                </span>
                              </div>

                              <div className="flex items-center gap-1.5">
                                <span className="text-[10px] font-mono text-muted-foreground">
                                  {room.areaM2}m²
                                </span>
                                <span className="text-[10px] font-mono font-extrabold text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded-full border border-amber-500/30">
                                  {room.percentualConcluido}%
                                </span>
                              </div>

                              {showBadges && (
                                <div className="flex items-center gap-1 mt-1">
                                  <Badge
                                    variant="outline"
                                    className={`text-[9px] px-1.5 py-0 h-4 font-mono ${getStatusBadgeVariant(
                                      room.statusObra,
                                    )}`}
                                  >
                                    {room.statusObra}
                                  </Badge>

                                  {room.pendencias.length > 0 && (
                                    <span className="flex items-center gap-0.5 text-[9px] font-bold text-amber-400 bg-amber-500/20 px-1 rounded">
                                      <AlertTriangle className="h-2.5 w-2.5" />
                                      {room.pendencias.length}
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>
                          </foreignObject>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* SVG Map Legend */}
              <div className="flex flex-wrap items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/40 gap-3">
                <div className="flex items-center gap-4 flex-wrap">
                  <span className="flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-emerald-500/40 border border-emerald-500" />
                    Concluído / Proximo de 100%
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-amber-500/40 border border-amber-500" />
                    Em Andamento
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-amber-600/40 border border-amber-500" />
                    Aguardando Material
                  </span>
                </div>

                <span className="font-mono text-[11px] text-amber-500 font-bold">
                  Escala Arquitetônica 1:50 · Obralux BIM Engine
                </span>
              </div>
            </GlassCard>

            {/* SIDEBAR ROOM SELECTOR LIST (1 col) */}
            <GlassCard className="p-4 space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-border/40 pb-2 mb-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    <Home className="h-4 w-4 text-amber-500" /> Lista de Ambientes:
                  </h3>
                  <span className="text-[10px] font-mono font-bold text-amber-500">
                    {roomsData.length} Cômodos
                  </span>
                </div>

                <div className="space-y-2 max-h-[480px] overflow-y-auto pr-1 scrollbar-thin">
                  {roomsData.map((room) => {
                    const Icon = room.icon;
                    const isSelected = activeRoomId === room.id;

                    return (
                      <button
                        key={room.id}
                        onClick={() => handleOpenRoomDetails(room.id)}
                        className={`w-full p-2.5 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer group ${
                          isSelected
                            ? "bg-amber-500/15 border-amber-500/50 text-foreground"
                            : "bg-muted/20 border-border/40 hover:bg-muted/40 text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500 group-hover:scale-110 transition-transform">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold truncate text-foreground">
                              {room.nome}
                            </p>
                            <p className="text-[10px] font-mono text-muted-foreground">
                              {room.areaM2}m² · {room.faseAtual.substring(0, 24)}...
                            </p>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-xs font-mono font-extrabold text-amber-500">
                            {room.percentualConcluido}%
                          </span>
                          <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform ml-auto" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 border-t border-border/40 text-center">
                <Button
                  onClick={() => {
                    if (roomsData.length > 0) handleOpenRoomDetails(roomsData[0].id);
                  }}
                  className="w-full text-xs rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold gap-1.5 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" /> Abrir Painel do Ambiente
                </Button>
              </div>
            </GlassCard>
          </div>

          {/* ========================================================================= */}
          {/* DRAWER / SIDE SHEET (PAINEL LATERAL SINCRONIZADO 360°)                   */}
          {/* ========================================================================= */}
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetContent className="w-full sm:max-w-2xl lg:max-w-3xl overflow-y-auto bg-slate-950 border-l border-border/60 p-0 shadow-2xl">
              {activeRoom ? (
                <div className="flex flex-col h-full space-y-0">
                  {/* SHEET HEADER BANNER */}
                  <div className="relative h-44 sm:h-52 w-full overflow-hidden shrink-0">
                    <img
                      src={activeRoom.bannerFoto}
                      alt={activeRoom.nome}
                      className="w-full h-full object-cover brightness-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

                    <div className="absolute bottom-4 left-6 right-6 space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge
                          variant="outline"
                          className="bg-amber-500/20 border-amber-500/40 text-amber-400 text-[10px] uppercase font-mono font-bold"
                        >
                          {activeRoom.categoria}
                        </Badge>
                        <Badge
                          variant="outline"
                          className={`text-[10px] uppercase font-mono font-bold ${getStatusBadgeVariant(
                            activeRoom.statusObra,
                          )}`}
                        >
                          {activeRoom.statusObra}
                        </Badge>
                        <span className="text-xs font-mono text-muted-foreground ml-auto">
                          {activeRoom.areaM2} m² de área
                        </span>
                      </div>

                      <h2 className="text-2xl font-extrabold text-foreground font-display">
                        {activeRoom.nome}
                      </h2>

                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-mono font-bold">
                          <span className="text-muted-foreground">Progresso do Cômodo:</span>
                          <span className="text-amber-500">{activeRoom.percentualConcluido}%</span>
                        </div>
                        <Progress value={activeRoom.percentualConcluido} className="h-2" />
                      </div>
                    </div>
                  </div>

                  {/* TABS NAVIGATION BAR FOR THE 10 DETAILED DIMENSIONS */}
                  <div className="p-4 bg-slate-900/90 border-b border-border/50 sticky top-0 z-20 backdrop-blur-md">
                    <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
                      {[
                        { id: "status", label: "Status & %", icon: Activity },
                        {
                          id: "checklist",
                          label: "Checklist",
                          icon: ListChecks,
                          badge:
                            activeRoom.checklist.filter((c) => c.feito).length +
                            "/" +
                            activeRoom.checklist.length,
                        },
                        { id: "custos", label: "Custos", icon: DollarSign },
                        {
                          id: "fotos",
                          label: "Fotos",
                          icon: Camera,
                          badge: activeRoom.fotos.length,
                        },
                        {
                          id: "projetos",
                          label: "Projetos",
                          icon: FileText,
                          badge: activeRoom.projetos.length,
                        },
                        {
                          id: "materiais",
                          label: "Materiais",
                          icon: Boxes,
                          badge: activeRoom.materiais.length,
                        },
                        {
                          id: "fornecedores",
                          label: "Fornecedores",
                          icon: Truck,
                          badge: activeRoom.fornecedores.length,
                        },
                        {
                          id: "pendencias",
                          label: "Pendências",
                          icon: AlertTriangle,
                          badge: activeRoom.pendencias.length,
                        },
                        { id: "cronograma", label: "Cronograma", icon: Calendar },
                        { id: "historico", label: "Histórico", icon: History },
                      ].map((tab) => {
                        const Icon = tab.icon;
                        const isActive = activeDrawerTab === tab.id;

                        return (
                          <button
                            key={tab.id}
                            onClick={() => setActiveDrawerTab(tab.id)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                              isActive
                                ? "bg-amber-500 text-slate-950 font-bold shadow-md scale-105"
                                : "bg-muted/20 border border-border/40 text-muted-foreground hover:text-foreground hover:bg-muted/40"
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                            {tab.label}
                            {tab.badge !== undefined && (
                              <span
                                className={`ml-1 text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                                  isActive
                                    ? "bg-slate-950 text-amber-400 font-bold"
                                    : "bg-muted/50 text-muted-foreground"
                                }`}
                              >
                                {tab.badge}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* TAB CONTENT SECTIONS */}
                  <div className="p-6 space-y-6 flex-1 overflow-y-auto">
                    {/* 1. STATUS & PROGRESS TAB */}
                    {activeDrawerTab === "status" && (
                      <div className="space-y-6">
                        <GlassCard className="p-4 space-y-4">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1.5">
                            <Activity className="h-4 w-4" /> Atualizar Status e Progresso (%
                            Concluído)
                          </h4>

                          <div className="space-y-3">
                            <div>
                              <label className="text-xs text-muted-foreground font-mono block mb-1">
                                Ajustar Porcentagem Concluída ({activeRoom.percentualConcluido}%):
                              </label>
                              <input
                                type="range"
                                min="0"
                                max="100"
                                value={activeRoom.percentualConcluido}
                                onChange={(e) =>
                                  handleUpdateRoomStatus(
                                    activeRoom.statusObra,
                                    parseInt(e.target.value),
                                  )
                                }
                                className="w-full accent-amber-500 cursor-pointer h-2 bg-muted rounded-lg"
                              />
                            </div>

                            <div>
                              <label className="text-xs text-muted-foreground font-mono block mb-1">
                                Status Atual da Obra neste Ambiente:
                              </label>
                              <div className="grid grid-cols-2 gap-2">
                                {[
                                  "Em Andamento",
                                  "Concluído",
                                  "Aguardando Material",
                                  "Em Vistoria",
                                ].map((st) => (
                                  <Button
                                    key={st}
                                    variant={activeRoom.statusObra === st ? "default" : "outline"}
                                    size="sm"
                                    onClick={() =>
                                      handleUpdateRoomStatus(
                                        st as PlantaRoomData["statusObra"],
                                        st === "Concluído" ? 100 : activeRoom.percentualConcluido,
                                      )
                                    }
                                    className={`text-xs rounded-xl h-9 cursor-pointer ${
                                      activeRoom.statusObra === st
                                        ? "bg-amber-500 text-slate-950 font-bold"
                                        : "border-border/60 text-muted-foreground"
                                    }`}
                                  >
                                    {st}
                                  </Button>
                                ))}
                              </div>
                            </div>
                          </div>
                        </GlassCard>

                        <GlassCard className="p-4 space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                            Fase Atual em Canteiro:
                          </h4>
                          <p className="text-sm font-semibold text-foreground bg-muted/20 p-3 rounded-xl border border-border/40">
                            {activeRoom.faseAtual}
                          </p>
                        </GlassCard>
                      </div>
                    )}

                    {/* 2. CHECKLIST TAB */}
                    {activeDrawerTab === "checklist" && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1.5">
                            <ListChecks className="h-4 w-4" /> Lista de Verificação de Qualidade &
                            Etapas
                          </h4>
                          <span className="text-xs font-mono text-muted-foreground">
                            {activeRoom.checklist.filter((c) => c.feito).length} de{" "}
                            {activeRoom.checklist.length} concluídas
                          </span>
                        </div>

                        <div className="space-y-2">
                          {activeRoom.checklist.map((item) => (
                            <div
                              key={item.id}
                              onClick={() => handleToggleChecklist(item.id)}
                              className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                                item.feito
                                  ? "bg-emerald-500/10 border-emerald-500/30 text-foreground"
                                  : "bg-muted/20 border-border/40 text-muted-foreground hover:bg-muted/40"
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <input
                                  type="checkbox"
                                  checked={item.feito}
                                  onChange={() => {}}
                                  className="h-4 w-4 rounded accent-emerald-500 cursor-pointer"
                                />
                                <span
                                  className={`text-xs font-semibold ${
                                    item.feito ? "line-through text-muted-foreground" : ""
                                  }`}
                                >
                                  {item.task}
                                </span>
                              </div>

                              <Badge
                                variant="outline"
                                className="text-[10px] font-mono text-muted-foreground border-border/40"
                              >
                                {item.responsavel}
                              </Badge>
                            </div>
                          ))}
                        </div>

                        <div className="pt-2 flex gap-2">
                          <Input
                            id="new-task-input"
                            placeholder="Adicionar nova verificação..."
                            className="text-xs rounded-xl h-9 bg-muted/20 border-border/60"
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                handleAddChecklistTask(e.currentTarget.value);
                                e.currentTarget.value = "";
                              }
                            }}
                          />
                          <Button
                            size="sm"
                            onClick={() => {
                              const el = document.getElementById(
                                "new-task-input",
                              ) as HTMLInputElement;
                              if (el && el.value) {
                                handleAddChecklistTask(el.value);
                                el.value = "";
                              }
                            }}
                            className="rounded-xl h-9 text-xs bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold shrink-0 cursor-pointer"
                          >
                            <Plus className="h-4 w-4" /> Adicionar
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* 3. CUSTOS TAB */}
                    {activeDrawerTab === "custos" && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          <div className="p-3.5 rounded-2xl bg-muted/20 border border-border/40 space-y-1">
                            <span className="text-[10px] uppercase font-mono text-muted-foreground">
                              Orçamento Previsto
                            </span>
                            <p className="text-lg font-extrabold font-mono text-foreground">
                              R$ {activeRoom.custoOrcado.toLocaleString("pt-BR")}
                            </p>
                          </div>
                          <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-1">
                            <span className="text-[10px] uppercase font-mono text-emerald-400">
                              Gasto Realizado
                            </span>
                            <p className="text-lg font-extrabold font-mono text-emerald-400">
                              R$ {activeRoom.custoRealizado.toLocaleString("pt-BR")}
                            </p>
                          </div>
                        </div>

                        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1.5 pt-2">
                          <DollarSign className="h-4 w-4" /> Detalhamento de Custos Por Categoria
                        </h4>

                        <div className="space-y-2">
                          {activeRoom.custos.map((custo) => (
                            <div
                              key={custo.id}
                              className="p-3 rounded-2xl bg-muted/20 border border-border/40 flex items-center justify-between text-xs"
                            >
                              <div>
                                <p className="font-bold text-foreground">{custo.descricao}</p>
                                <span className="text-[10px] font-mono text-muted-foreground">
                                  {custo.categoria}
                                </span>
                              </div>
                              <div className="text-right font-mono">
                                <span className="font-extrabold text-foreground">
                                  R$ {custo.realizado.toLocaleString("pt-BR")}
                                </span>
                                <span className="block text-[10px] text-muted-foreground">
                                  Orçado: R$ {custo.orcado.toLocaleString("pt-BR")}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 4. FOTOS TAB */}
                    {activeDrawerTab === "fotos" && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1.5">
                            <Camera className="h-4 w-4" /> Galeria de Acompanhamento da Obra
                          </h4>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              toast.info("Selecione uma foto para upload no ambiente.")
                            }
                            className="rounded-xl h-8 text-xs border-border/60 cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5 mr-1" /> Enviar Foto
                          </Button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {activeRoom.fotos.map((foto) => (
                            <div
                              key={foto.id}
                              onClick={() => setPreviewPhotoUrl(foto.url)}
                              className="group relative rounded-2xl overflow-hidden border border-border/50 bg-slate-900 cursor-pointer"
                            >
                              <img
                                src={foto.url}
                                alt={foto.legenda}
                                className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent p-3 flex flex-col justify-end">
                                <p className="text-xs font-bold text-foreground">{foto.legenda}</p>
                                <p className="text-[10px] font-mono text-muted-foreground">
                                  {foto.data} · Fase: {foto.fase}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 5. PROJETOS TAB */}
                    {activeDrawerTab === "projetos" && (
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1.5">
                          <FileText className="h-4 w-4" /> Pranchas & Projetos Técnicos (DWG / PDF)
                        </h4>

                        <div className="space-y-2">
                          {activeRoom.projetos.map((proj) => (
                            <div
                              key={proj.id}
                              className="p-3 rounded-2xl bg-muted/20 border border-border/40 flex items-center justify-between text-xs"
                            >
                              <div className="flex items-center gap-2.5">
                                <FileText className="h-5 w-5 text-amber-500 shrink-0" />
                                <div>
                                  <p className="font-bold text-foreground">{proj.nome}</p>
                                  <span className="text-[10px] font-mono text-muted-foreground">
                                    {proj.tipo} · {proj.versao} · {proj.tamanho}
                                  </span>
                                </div>
                              </div>

                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => toast.success(`Baixando arquivo ${proj.nome}...`)}
                                className="rounded-xl h-8 w-8 p-0 text-amber-500 hover:bg-amber-500/10 cursor-pointer"
                              >
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 6. MATERIAIS TAB */}
                    {activeDrawerTab === "materiais" && (
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1.5">
                          <Boxes className="h-4 w-4" /> Lista de Materiais Alocados neste Ambiente
                        </h4>

                        <div className="space-y-2">
                          {activeRoom.materiais.map((mat) => (
                            <div
                              key={mat.id}
                              className="p-3 rounded-2xl bg-muted/20 border border-border/40 flex items-center justify-between text-xs"
                            >
                              <div>
                                <p className="font-bold text-foreground">{mat.nome}</p>
                                <span className="text-[10px] font-mono text-muted-foreground">
                                  Qtd: {mat.quantidade} · Fornecedor: {mat.fornecedor}
                                </span>
                              </div>

                              <Badge
                                variant="outline"
                                className={`text-[10px] font-mono ${
                                  mat.statusEntrega === "Entregue"
                                    ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
                                    : "bg-amber-500/20 text-amber-400 border-amber-500/40"
                                }`}
                              >
                                {mat.statusEntrega}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 7. FORNECEDORES TAB */}
                    {activeDrawerTab === "fornecedores" && (
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1.5">
                          <Truck className="h-4 w-4" /> Empreiteiros e Fornecedores Ativos
                        </h4>

                        <div className="space-y-2">
                          {activeRoom.fornecedores.map((forn) => (
                            <div
                              key={forn.id}
                              className="p-3.5 rounded-2xl bg-muted/20 border border-border/40 space-y-2 text-xs"
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-bold text-foreground">{forn.empresa}</p>
                                  <span className="text-[10px] font-mono text-amber-400">
                                    {forn.especialidade} · Contrato: R${" "}
                                    {forn.valorContrato.toLocaleString("pt-BR")}
                                  </span>
                                </div>
                                <Badge
                                  variant="outline"
                                  className="text-[10px] font-mono border-amber-500/40 text-amber-400"
                                >
                                  {forn.statusServico}
                                </Badge>
                              </div>

                              <div className="flex items-center justify-between pt-2 border-t border-border/40 text-[11px] text-muted-foreground">
                                <span>Resp: {forn.responsavel}</span>
                                <div className="flex gap-2">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() =>
                                      window.open(
                                        `https://wa.me/55${forn.telefone.replace(/\D/g, "")}`,
                                        "_blank",
                                      )
                                    }
                                    className="rounded-xl h-7 text-[10px] gap-1 border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10 cursor-pointer"
                                  >
                                    <MessageSquare className="h-3 w-3" /> WhatsApp
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 8. PENDÊNCIAS TAB */}
                    {activeDrawerTab === "pendencias" && (
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1.5">
                          <AlertTriangle className="h-4 w-4" /> Lista de Inconformidades e Anomalias
                        </h4>

                        {activeRoom.pendencias.length === 0 ? (
                          <div className="p-4 text-center text-xs text-muted-foreground border border-dashed rounded-2xl">
                            Nenhuma pendência ou anomalia aberta para este ambiente!
                          </div>
                        ) : (
                          <div className="space-y-2">
                            {activeRoom.pendencias.map((pen) => (
                              <div
                                key={pen.id}
                                className="p-3.5 rounded-2xl bg-muted/20 border border-border/40 space-y-1 text-xs"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="font-bold text-foreground">{pen.descricao}</span>
                                  <Badge
                                    variant="outline"
                                    className={`text-[10px] font-mono ${
                                      pen.prioridade === "Alta"
                                        ? "bg-rose-500/20 text-rose-400 border-rose-500/40"
                                        : "bg-amber-500/20 text-amber-400 border-amber-500/40"
                                    }`}
                                  >
                                    {pen.prioridade}
                                  </Badge>
                                </div>
                                <div className="flex justify-between text-[10px] font-mono text-muted-foreground pt-1">
                                  <span>Resp: {pen.responsavel}</span>
                                  <span>Prazo: {pen.prazo}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* 9. CRONOGRAMA TAB */}
                    {activeDrawerTab === "cronograma" && (
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1.5">
                          <Calendar className="h-4 w-4" /> Etapas do Cronograma no Ambiente
                        </h4>

                        <div className="space-y-3">
                          {activeRoom.cronograma.map((etapa) => (
                            <div
                              key={etapa.id}
                              className="p-3 rounded-2xl bg-muted/20 border border-border/40 space-y-2 text-xs"
                            >
                              <div className="flex justify-between font-bold">
                                <span>{etapa.etapa}</span>
                                <span className="text-amber-500 font-mono">{etapa.progresso}%</span>
                              </div>
                              <Progress value={etapa.progresso} className="h-1.5" />
                              <div className="flex justify-between text-[10px] font-mono text-muted-foreground">
                                <span>Início: {etapa.inicio}</span>
                                <span>Término: {etapa.fim}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 10. HISTÓRICO TAB */}
                    {activeDrawerTab === "historico" && (
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1.5">
                          <History className="h-4 w-4" /> Histórico de Atualizações Sincronizadas
                        </h4>

                        <div className="space-y-2">
                          {activeRoom.historico.map((log) => (
                            <div
                              key={log.id}
                              className="p-3 rounded-2xl bg-muted/20 border border-border/40 text-xs space-y-1"
                            >
                              <div className="flex justify-between font-bold text-foreground">
                                <span>{log.acao}</span>
                                <span className="text-[10px] font-mono text-muted-foreground">
                                  {log.data}
                                </span>
                              </div>
                              <p className="text-muted-foreground text-[11px]">{log.detalhes}</p>
                              <span className="text-[10px] font-mono text-amber-400 block pt-0.5">
                                Por: {log.autor}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : null}
            </SheetContent>
          </Sheet>

          {/* PHOTO PREVIEW LIGHTBOX DIALOG */}
          <Dialog open={!!previewPhotoUrl} onOpenChange={() => setPreviewPhotoUrl(null)}>
            <DialogContent className="max-w-3xl bg-slate-950 border border-border/60 p-2">
              <DialogHeader className="hidden">
                <DialogTitle>Visualização da Foto da Obra</DialogTitle>
              </DialogHeader>
              {previewPhotoUrl && (
                <img
                  src={previewPhotoUrl}
                  alt="Ampliação foto da obra"
                  className="w-full h-auto max-h-[80vh] object-contain rounded-xl"
                />
              )}
            </DialogContent>
          </Dialog>
        </>
      )}
    </PageShell>
  );
}
