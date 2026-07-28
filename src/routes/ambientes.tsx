import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { GlassCard, PageShell } from "@/components/page-shell";
import { KpiCard } from "@/components/design-system/kpi-card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
  CheckCircle2,
  Clock,
  AlertCircle,
  DollarSign,
  Camera,
  FileText,
  AlertTriangle,
  Calendar,
  Boxes,
  Zap,
  Plug,
  Droplets,
  Armchair,
  Grid,
  ChevronRight,
  Plus,
  Search,
  Eye,
  Download,
  Layers,
  ListChecks,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/ambientes")({
  head: () => ({
    meta: [
      { title: "Detalhamento por Ambiente · Obralux SaaS" },
      {
        name: "description",
        content:
          "Página individual para cada ambiente da obra: Sala, Cozinha, Quartos, Banheiros, Lavanderia, Garagem, Área Gourmet, Piscina e Jardim. Acompanhe checklist, custos, fotos, projetos, pendências, cronograma, materiais, iluminação, tomadas, hidráulica, marcenaria, gesso e % de conclusão.",
      },
      { property: "og:title", content: "Ambientes & Cômodos · Obralux SaaS" },
      {
        property: "og:description",
        content:
          "Gestão 360° por ambiente com fotos, iluminação, tomadas, marcenaria, gesso e custos.",
      },
    ],
  }),
  component: AmbientesPaginaIndividual,
});

// TYPES
export type RoomId =
  | "todos"
  | "sala"
  | "cozinha"
  | "quartos"
  | "banheiros"
  | "lavanderia"
  | "garagem"
  | "area_gourmet"
  | "piscina"
  | "jardim";

export type RoomDetailSubTab =
  | "checklist"
  | "custos"
  | "fotos"
  | "projetos"
  | "pendencias"
  | "cronograma"
  | "materiais"
  | "iluminacao"
  | "tomadas"
  | "hidraulica"
  | "marcenaria"
  | "gesso";

export interface ChecklistTask {
  id: string;
  task: string;
  done: boolean;
  responsavel: string;
}

export interface CustoItem {
  id: string;
  descricao: string;
  categoria: string;
  orcado: number;
  realizado: number;
}

export interface FotoItem {
  id: string;
  url: string;
  legenda: string;
  data: string;
  fase: string;
}

export interface ProjetoItem {
  id: string;
  nome: string;
  tipo: "Arquitetônico" | "Elétrico" | "Hidráulico" | "Marcenaria" | "Iluminação" | "Gesso";
  versao: string;
  dataAtualizacao: string;
  arquivoSize: string;
}

export interface PendenciaItem {
  id: string;
  descricao: string;
  prioridade: "Alta" | "Média" | "Baixa";
  responsavel: string;
  status: "Pendente" | "Em Andamento" | "Resolvido";
  prazo: string;
}

export interface CronogramaItem {
  id: string;
  etapa: string;
  inicio: string;
  fim: string;
  progresso: number;
  status: "Concluído" | "Em Andamento" | "Atrasado" | "Não Iniciado";
}

export interface MaterialItem {
  id: string;
  nome: string;
  quantidade: string;
  fornecedor: string;
  statusEntrega: "Entregue" | "Em Trânsito" | "Pendente";
}

export interface IluminacaoItem {
  id: string;
  circuito: string;
  tipo: "Perfil LED" | "Pendente" | "Spot Embutido" | "Arandela" | "Fita LED Warm";
  modelo: string;
  temperaturaCor: string;
  dimerizavel: boolean;
  quantidade: number;
}

export interface TomadaItem {
  id: string;
  localizacao: string;
  tipo: "10A" | "20A" | "USB-C Dual" | "Piso Pop-up" | "Interruptor Touch";
  voltagem: "110V" | "220V";
  quantidade: number;
}

export interface HidraulicaItem {
  id: string;
  ponto: string;
  especificacao: string;
  aguaQuente: boolean;
  pressaoReq: string;
  status: "Instalado" | "Testado" | "Pendente";
}

export interface MarcenariaItem {
  id: string;
  modulo: string;
  acabamento: string;
  ferragens: string;
  status: "Projeto Aprovado" | "Em Fabricação" | "Montagem" | "Concluído";
}

export interface GessoItem {
  id: string;
  tipoForro: string;
  cortineiroIluminado: boolean;
  tabicaSombra: boolean;
  espessura: string;
  status: "Estruturação" | "Chapa Placo" | "Pintado" | "Concluído";
}

export interface RoomCompletoData {
  id: RoomId;
  nome: string;
  categoria: string;
  icon: React.ElementType;
  percentualConcluido: number;
  faseAtual: string;
  custoOrcado: number;
  custoRealizado: number;
  bannerFoto: string;

  checklist: ChecklistTask[];
  custos: CustoItem[];
  fotos: FotoItem[];
  projetos: ProjetoItem[];
  pendencias: PendenciaItem[];
  cronograma: CronogramaItem[];
  materiais: MaterialItem[];
  iluminacao: IluminacaoItem[];
  tomadas: TomadaItem[];
  hidraulica: HidraulicaItem[];
  marcenaria: MarcenariaItem[];
  gesso: GessoItem[];
}

// COMPLETE DATA FOR ALL 9 ROOMS
const ROOMS_DATA: RoomCompletoData[] = [
  {
    id: "sala",
    nome: "Sala de Estar & Jantar Integrada",
    categoria: "Social / Convivência",
    icon: Home,
    percentualConcluido: 78,
    faseAtual: "Instalação de Revestimento & Painel",
    custoOrcado: 95000,
    custoRealizado: 84200,
    bannerFoto:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&auto=format&fit=crop&q=80",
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
        responsavel: "Equipe de Revestimento",
      },
      {
        id: "c3",
        task: "Rejuntamento epóxi fosco aplicado",
        feito: true,
        responsavel: "Equipe de Revestimento",
      },
      {
        id: "c4",
        task: "Rodapé embutido de 15cm em quartzo instalado",
        feito: false,
        responsavel: "Marcenaria",
      },
      {
        id: "c5",
        task: "Infraestrutura de automação de som e TV no ripado",
        feito: false,
        responsavel: "Eletricista Viana",
      },
    ],
    custos: [
      {
        id: "cust-1",
        descricao: "Porcelanato 120x120 Calacatta",
        categoria: "Revestimentos",
        orcado: 25000,
        gasto: 24800,
      },
      {
        id: "cust-2",
        descricao: "Painel Ripado em Freijó Cumaru",
        categoria: "Marcenaria",
        orcado: 38000,
        gasto: 35000,
      },
      {
        id: "cust-3",
        descricao: "Iluminação Técnica e Pendente Jantar",
        categoria: "Iluminação",
        orcado: 18000,
        gasto: 14400,
      },
      {
        id: "cust-4",
        descricao: "Forro de Gesso com Tabica e Rasgo",
        categoria: "Gesso",
        orcado: 14000,
        gasto: 10000,
      },
    ],
    fotos: [
      {
        id: "f1",
        url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500&auto=format&fit=crop&q=60",
        legenda: "Visão do living com porcelanato 120x120",
        data: "2026-07-20",
        fase: "Piso",
      },
      {
        id: "f2",
        url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=500&auto=format&fit=crop&q=60",
        legenda: "Instalação do painel de madeira da TV",
        data: "2026-07-24",
        fase: "Marcenaria",
      },
    ],
    projetos: [
      {
        id: "p1",
        nome: "ARQ-SALA-R04.pdf",
        tipo: "Arquitetônico",
        versao: "v2.1",
        dataAtualizacao: "2026-06-15",
        arquivoSize: "4.8 MB",
      },
      {
        id: "p2",
        nome: "ELE-SALA-AUTOMACAO.dwg",
        tipo: "Elétrico",
        versao: "v1.4",
        dataAtualizacao: "2026-07-01",
        arquivoSize: "12.1 MB",
      },
      {
        id: "p3",
        nome: "MAR-SALA-PAINEL-TV.pdf",
        tipo: "Marcenaria",
        versao: "v3.0",
        dataAtualizacao: "2026-07-10",
        arquivoSize: "8.2 MB",
      },
    ],
    pendencias: [
      {
        id: "pen-1",
        descricao: "Trocar espelho do interruptor touch da entrada que veio riscado",
        prioridade: "Baixa",
        responsavel: "Eletricista Viana",
        status: "Em Andamento",
        prazo: "2026-08-02",
      },
      {
        id: "pen-2",
        descricao: "Ajustar alinhamento da tabica de gesso sobre o sofá",
        prioridade: "Média",
        responsavel: "Gesseiro Lucas",
        status: "Pendente",
        prazo: "2026-08-05",
      },
    ],
    cronograma: [
      {
        id: "cr-1",
        etapa: "Alvenaria e Requadros",
        inicio: "2026-05-01",
        fim: "2026-05-15",
        progresso: 100,
        status: "Concluído",
      },
      {
        id: "cr-2",
        etapa: "Gesso e Cortineiro",
        inicio: "2026-05-16",
        fim: "2026-06-05",
        progresso: 100,
        status: "Concluído",
      },
      {
        id: "cr-3",
        etapa: "Assentamento de Piso",
        inicio: "2026-06-06",
        fim: "2026-07-15",
        progresso: 100,
        status: "Concluído",
      },
      {
        id: "cr-4",
        etapa: "Marcenaria e Painéis",
        inicio: "2026-07-16",
        fim: "2026-08-10",
        progresso: 60,
        status: "Em Andamento",
      },
      {
        id: "cr-5",
        etapa: "Pintura Final Aveludada",
        inicio: "2026-08-11",
        fim: "2026-08-25",
        progresso: 0,
        status: "Não Iniciado",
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
        nome: "Pendente Linear 300cm Warm 2700K",
        quantidade: "1 unid",
        fornecedor: "Lumini",
        statusEntrega: "Em Trânsito",
      },
    ],
    iluminacao: [
      {
        id: "il-1",
        circuito: "C01 - Sanca Cortineiro",
        tipo: "Fita LED Warm",
        modelo: "COB 24V 2700K 12W/m",
        temperaturaCor: "2700K Warm",
        dimerizavel: true,
        quantidade: 18,
      },
      {
        id: "il-2",
        circuito: "C02 - Spots Destaque Quadros",
        tipo: "Spot Embutido",
        modelo: "No-Frame Anti-Ofuscante GU10",
        temperaturaCor: "3000K",
        dimerizavel: true,
        quantidade: 8,
      },
      {
        id: "il-3",
        circuito: "C03 - Mesa de Jantar",
        tipo: "Pendente",
        modelo: "Pendente Flutuante Bossa",
        temperaturaCor: "2700K Warm",
        dimerizavel: true,
        quantidade: 1,
      },
    ],
    tomadas: [
      {
        id: "t1",
        localizacao: "Bancada TV / Home Theater",
        tipo: "20A",
        voltagem: "110V",
        quantidade: 6,
      },
      {
        id: "t2",
        localizacao: "Lateral do Sofá",
        tipo: "USB-C Dual",
        voltagem: "110V",
        quantidade: 2,
      },
      {
        id: "t3",
        localizacao: "Piso para Lareira Ecológica",
        tipo: "Piso Pop-up",
        voltagem: "220V",
        quantidade: 1,
      },
    ],
    hidraulica: [],
    marcenaria: [
      {
        id: "mar-1",
        modulo: "Painel Ripado de TV + Rack Suspenso",
        acabamento: "Laccato Fendi + Lamine Cumaru",
        ferragens: "Blum Tip-On / Corrediças Ocultas",
        status: "Montagem",
      },
      {
        id: "mar-2",
        modulo: "Cristaleira Embutida com Portas de Vidro Fluted",
        acabamento: "Perfilaria Alumínio Bronze + LED Interno",
        ferragens: "Dobradiças Blum 110º Soft",
        status: "Em Fabricação",
      },
    ],
    gesso: [
      {
        id: "g1",
        tipoForro: "Forro Drywall Placo ST 12.5mm",
        cortineiroIluminado: true,
        tabicaSombra: true,
        espessura: "12.5 mm",
        status: "Concluído",
      },
    ],
  },
  {
    id: "cozinha",
    nome: "Cozinha & Ilha Gourmet",
    categoria: "Serviço & Gourmet",
    icon: Utensils,
    percentualConcluido: 62,
    faseAtual: "Assentamento da Bancada em Quartzo & Ilha",
    custoOrcado: 140000,
    custoRealizado: 112000,
    bannerFoto:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80",
    checklist: [
      {
        id: "cc1",
        task: "Pontos de água quente/fria e esgoto para lava-louças",
        feito: true,
        responsavel: "Encanador Mario",
      },
      {
        id: "cc2",
        task: "Infraestrutura de gás encanado e cooktop por indução",
        feito: true,
        responsavel: "Instalação Gás",
      },
      {
        id: "cc3",
        task: "Medição fina para bancada em Quartzo Calacatta",
        feito: true,
        responsavel: "Marmoraria Elite",
      },
      {
        id: "cc4",
        task: "Montagem dos armários aéreos em MDF Matt White",
        feito: false,
        responsavel: "Marcenaria",
      },
      {
        id: "cc5",
        task: "Passagem dos perfis de LED sob a bancada",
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
        gasto: 42000,
      },
      {
        id: "c-2",
        descricao: "Armários sob medida com ferragens Blum",
        categoria: "Marcenaria",
        orcado: 55000,
        gasto: 48000,
      },
      {
        id: "c-3",
        descricao: "Cooktop Indução + Coifa de Ilha Franke",
        categoria: "Eletros",
        orcado: 22000,
        gasto: 15000,
      },
      {
        id: "c-4",
        descricao: "Metais Debacco e Torneira Monocomando Gourmet",
        categoria: "Metais",
        orcado: 18000,
        gasto: 7000,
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
        arquivoSize: "6.1 MB",
      },
      {
        id: "p-c2",
        nome: "HID-COZINHA-AGUA-ESGOTO.dwg",
        tipo: "Hidráulico",
        versao: "v2.0",
        dataAtualizacao: "2026-06-28",
        arquivoSize: "9.4 MB",
      },
      {
        id: "p-c3",
        nome: "MAR-COZINHA-DETALHAMENTO.pdf",
        tipo: "Marcenaria",
        versao: "v4.2",
        dataAtualizacao: "2026-07-12",
        arquivoSize: "14.2 MB",
      },
    ],
    pendencias: [
      {
        id: "pen-c1",
        descricao: "Aguardando furação da torneira monocomando na cuba de inox Franke",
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
        etapa: "Instalação de Revestimentos de Parede",
        inicio: "2026-05-26",
        fim: "2026-06-15",
        progresso: 100,
        status: "Concluído",
      },
      {
        id: "cr-c3",
        etapa: "Bancadas de Quartzo e Cuba Esculpida",
        inicio: "2026-06-16",
        fim: "2026-07-25",
        progresso: 90,
        status: "Em Andamento",
      },
      {
        id: "cr-c4",
        etapa: "Armários e Marcenaria sob medida",
        inicio: "2026-07-26",
        fim: "2026-08-20",
        progresso: 30,
        status: "Em Andamento",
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
        nome: "Cuba Inox Franke Franke Undermount 70cm",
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
    iluminacao: [
      {
        id: "il-c1",
        circuito: "C01 - Perfil LED Sob Armários Aéreos",
        tipo: "Perfil LED",
        modelo: "Perfil de Embutir Slim 24V 4000K Neutro",
        temperaturaCor: "4000K Neutra",
        dimerizavel: true,
        quantidade: 4,
      },
      {
        id: "il-c2",
        circuito: "C02 - Ilha Central",
        tipo: "Pendente",
        modelo: "Pendente Tubo Minimalista Dourado",
        temperaturaCor: "3000K Warm",
        dimerizavel: true,
        quantidade: 3,
      },
    ],
    tomadas: [
      {
        id: "t-c1",
        localizacao: "Torre de Fornos / Microondas",
        tipo: "20A",
        voltagem: "220V",
        quantidade: 3,
      },
      {
        id: "t-c2",
        localizacao: "Ilha Central (Torre Pop-up Embutida)",
        tipo: "Piso Pop-up",
        voltagem: "110V",
        quantidade: 4,
      },
      {
        id: "t-c3",
        localizacao: "Bancada Principal de Trabalho",
        tipo: "10A",
        voltagem: "110V",
        quantidade: 6,
      },
    ],
    hidraulica: [
      {
        id: "h-c1",
        ponto: "Alimentação Geladeira Side-by-Side (Filtro)",
        especificacao: "Ponto de Água 1/2'' com registro individual",
        aguaQuente: false,
        pressaoReq: "15 mca",
        status: "Instalado",
      },
      {
        id: "h-c2",
        ponto: "Cuba Principal + Lava Louças 14 Serviços",
        especificacao: "Ponto Duplo Água Quente/Fria + Sifão Triplo",
        aguaQuente: true,
        pressaoReq: "20 mca",
        status: "Testado",
      },
    ],
    marcenaria: [
      {
        id: "mar-c1",
        modulo: "Armários Aéreos com Portas Basculantes e LED",
        acabamento: "MDF Ultra Matt White + Vidro Reflecta",
        ferragens: "Pistões a Gás + Dobradiças Blumotion",
        status: "Em Fabricação",
      },
      {
        id: "mar-c2",
        modulo: "Torre Quente para Forno & Microondas",
        acabamento: "MDF Louro Freijó Natural",
        ferragens: "Gavetões Blum Tandembox",
        status: "Em Fabricação",
      },
    ],
    gesso: [
      {
        id: "g-c1",
        tipoForro: "Forro Drywall com Rasgo de Luz sobre a Ilha",
        cortineiroIluminado: false,
        tabicaSombra: true,
        espessura: "12.5 mm",
        status: "Concluído",
      },
    ],
  },
  {
    id: "quartos",
    nome: "Suíte Master & Dormitórios",
    categoria: "Área Íntima",
    icon: BedDouble,
    percentualConcluido: 70,
    faseAtual: "Piso Vinílico & Pintura Aveludada",
    custoOrcado: 110000,
    custoRealizado: 88000,
    bannerFoto:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&auto=format&fit=crop&q=80",
    checklist: [
      {
        id: "cq1",
        task: "Piso Vinílico amadeirado Tarkett colado",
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
        task: "Pintura acrílica aveludada cor Calpina Suvinil",
        feito: false,
        responsavel: "Pintor Claudio",
      },
      {
        id: "cq4",
        task: "Montagem da marcenaria do closet sob medida",
        feito: false,
        responsavel: "Marcenaria",
      },
    ],
    custos: [
      {
        id: "cq-1",
        descricao: "Piso Vinílico Tarkett Amadeirado 3mm",
        categoria: "Pisos",
        orcado: 22000,
        gasto: 21500,
      },
      {
        id: "cq-2",
        descricao: "Closet Integrado com LED embutido",
        categoria: "Marcenaria",
        orcado: 58000,
        gasto: 48000,
      },
      {
        id: "cq-3",
        descricao: "Ar Condicionado Inverter Multi-Split LG",
        categoria: "Climatização",
        orcado: 18000,
        gasto: 18000,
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
        arquivoSize: "5.2 MB",
      },
      {
        id: "pq-2",
        nome: "MAR-CLOSET-INTEGRADO.pdf",
        tipo: "Marcenaria",
        versao: "v3.1",
        dataAtualizacao: "2026-07-05",
        arquivoSize: "11.0 MB",
      },
    ],
    pendencias: [
      {
        id: "pen-q1",
        descricao: "Ajustar duto de drenagem do Ar Condicionado no quarto 2",
        prioridade: "Média",
        responsavel: "Equipe Climatização",
        status: "Em Andamento",
        prazo: "2026-08-01",
      },
    ],
    cronograma: [
      {
        id: "cr-q1",
        etapa: "Instalação de Vinílico e Rodapés Santa Luzia",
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
    materiais: [
      {
        id: "mq-1",
        nome: "Piso Vinílico Tarkett Amadeirado Cumaru",
        quantidade: "120 m²",
        fornecedor: "Tarkett Brasil",
        statusEntrega: "Entregue",
      },
    ],
    iluminacao: [
      {
        id: "ilq-1",
        circuito: "C01 - Sanca Cabeceira",
        tipo: "Fita LED Warm",
        modelo: "COB 2700K 14W/m UltraWarm",
        temperaturaCor: "2700K Warm",
        dimerizavel: true,
        quantidade: 12,
      },
    ],
    tomadas: [
      {
        id: "tq-1",
        localizacao: "Ambos os Lados da Cama (Criado-Mudo)",
        tipo: "USB-C Dual",
        voltagem: "110V",
        quantidade: 4,
      },
    ],
    hidraulica: [],
    marcenaria: [
      {
        id: "marq-1",
        modulo: "Closet Aberto em U com Iluminação LED",
        acabamento: "MDF Carvalho Treviso",
        ferragens: "Gavetas Touch Blum",
        status: "Montagem",
      },
    ],
    gesso: [
      {
        id: "gq-1",
        tipoForro: "Forro com Rebaixo para Ar Condicionado Cassete",
        cortineiroIluminado: true,
        tabicaSombra: true,
        espessura: "12.5 mm",
        status: "Concluído",
      },
    ],
  },
  {
    id: "banheiros",
    nome: "Banheiro Master & Social",
    categoria: "Área Molhada / Banho",
    icon: Bath,
    percentualConcluido: 85,
    faseAtual: "Instalação de Louças & Metais Finos Deca",
    custoOrcado: 80000,
    custoRealizado: 72000,
    bannerFoto:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80",
    checklist: [
      {
        id: "cb1",
        task: "Impermeabilização com manta líquida e teste de estanqueidade 72h",
        feito: true,
        responsavel: "Engenheiro Rodrigo",
      },
      {
        id: "cb2",
        task: "Nicho esculpido em Quartzolit e porcelanato assentado",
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
        task: "Box até o teto em vidro temperado 10mm instalado",
        feito: false,
        responsavel: "Videria VidroGass",
      },
    ],
    custos: [
      {
        id: "cb-1",
        descricao: "Porcelanato Biancogres 90x90 Calacatta",
        categoria: "Revestimento",
        orcado: 18000,
        gasto: 17500,
      },
      {
        id: "cb-2",
        descricao: "Metais Dourados Deca + Duchas de Teto",
        categoria: "Metais",
        orcado: 28000,
        gasto: 26000,
      },
      {
        id: "cb-3",
        descricao: "Bancadas Esculpidas em Quartzo White",
        categoria: "Marmoraria",
        orcado: 22000,
        gasto: 21000,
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
        arquivoSize: "4.1 MB",
      },
    ],
    pendencias: [
      {
        id: "pen-b1",
        descricao: "Instalar espelho com desembaçador elétrico na suíte master",
        prioridade: "Média",
        responsavel: "Vidraçaria VidroGass",
        status: "Em Andamento",
        prazo: "2026-08-03",
      },
    ],
    cronograma: [
      {
        id: "cr-b1",
        etapa: "Impermeabilização e Teste de Estanqueidade",
        inicio: "2026-05-01",
        fim: "2026-05-15",
        progresso: 100,
        status: "Concluído",
      },
      {
        id: "cr-b2",
        etapa: "Instalação de Louças e Metais Deca",
        inicio: "2026-07-15",
        fim: "2026-07-30",
        progresso: 90,
        status: "Em Andamento",
      },
    ],
    materiais: [
      {
        id: "mb-1",
        nome: "Bacia Sanitária Monobloco Kohler",
        quantidade: "3 unid",
        fornecedor: "Kohler Brasil",
        statusEntrega: "Entregue",
      },
    ],
    iluminacao: [
      {
        id: "ilb-1",
        circuito: "C01 - Espelho Camarim + Nicho",
        tipo: "Perfil LED",
        modelo: "Slim IP65 Protegido Umidade",
        temperaturaCor: "3000K",
        dimerizavel: false,
        quantidade: 3,
      },
    ],
    tomadas: [
      {
        id: "tb-1",
        localizacao: "Bancada do Espelho (Secador de Cabelo)",
        tipo: "20A",
        voltagem: "220V",
        quantidade: 2,
      },
    ],
    hidraulica: [
      {
        id: "hb-1",
        ponto: "Chuveiro de Teto com Misturador Monocomando",
        especificacao: "Pressurizador Rowa 25 mca + Água Solar",
        aguaQuente: true,
        pressaoReq: "25 mca",
        status: "Testado",
      },
    ],
    marcenaria: [
      {
        id: "marb-1",
        modulo: "Gabinete Suspenso em MDF Naval Ripado",
        acabamento: "MDF Amadeirado Freijó com Cava Embutida",
        ferragens: "Corrediças Ocultas Inox",
        status: "Concluído",
      },
    ],
    gesso: [
      {
        id: "gb-1",
        tipoForro: "Forro Drywall RU (Verde - Resistente à Umidade)",
        cortineiroIluminado: false,
        tabicaSombra: true,
        espessura: "12.5 mm",
        status: "Concluído",
      },
    ],
  },
  {
    id: "lavanderia",
    nome: "Lavanderia & Área de Serviço",
    categoria: "Serviço",
    icon: Shirt,
    percentualConcluido: 88,
    faseAtual: "Testes de Drenagem de Lavadora & Sifões",
    custoOrcado: 35000,
    custoRealizado: 31000,
    bannerFoto:
      "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=800&auto=format&fit=crop&q=80",
    checklist: [
      {
        id: "cl1",
        task: "Impermeabilização do piso e ralos de segurança",
        feito: true,
        responsavel: "Engenheiro Rodrigo",
      },
      {
        id: "cl2",
        task: "Bancada em Granito São Gabriel Escovado instalada",
        feito: true,
        responsavel: "Marmoraria Elite",
      },
      {
        id: "cl3",
        task: "Instalação do varal elétrico automatizado no gesso",
        feito: true,
        responsavel: "Eletricista Viana",
      },
      {
        id: "cl4",
        task: "Instalação do aquecedor a gás Rinnai 35L",
        feito: false,
        responsavel: "Rinnai Técnico",
      },
    ],
    custos: [
      {
        id: "cl-1",
        descricao: "Bancada e Tanque Esculpido Granito",
        categoria: "Marmoraria",
        orcado: 9000,
        gasto: 8500,
      },
      {
        id: "cl-2",
        descricao: "Armários sob medida MDF Rattan",
        categoria: "Marcenaria",
        orcado: 15000,
        gasto: 14000,
      },
    ],
    fotos: [
      {
        id: "fl-1",
        url: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=500&auto=format&fit=crop&q=60",
        legenda: "Lavanderia funcional com tanque inox e armários",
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
        arquivoSize: "2.8 MB",
      },
    ],
    pendencias: [
      {
        id: "pen-l1",
        descricao: "Instalar duto de exaustão de inox do aquecedor a gás",
        prioridade: "Alta",
        responsavel: "Técnico Rinnai",
        status: "Em Andamento",
        prazo: "2026-07-31",
      },
    ],
    cronograma: [
      {
        id: "cr-l1",
        etapa: "Instalações Hidráulicas e Gás Rinnai",
        inicio: "2026-05-15",
        fim: "2026-06-10",
        progresso: 100,
        status: "Concluído",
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
    iluminacao: [
      {
        id: "ill-1",
        circuito: "C01 - Iluminação Geral Operacional",
        tipo: "Spot Embutido",
        modelo: "Painel LED Embutir 4000K",
        temperaturaCor: "4000K",
        dimerizavel: false,
        quantidade: 4,
      },
    ],
    tomadas: [
      {
        id: "tl-1",
        localizacao: "Lava e Seca + Secadora Suspensa",
        tipo: "20A",
        voltagem: "220V",
        quantidade: 3,
      },
    ],
    hidraulica: [
      {
        id: "hl-1",
        ponto: "Ponto para Máquina de Lavar com Ralo de Escape",
        especificacao: "Torneira de Parede Deca 1/2 com Registro",
        aguaQuente: true,
        pressaoReq: "15 mca",
        status: "Testado",
      },
    ],
    marcenaria: [
      {
        id: "marl-1",
        modulo: "Armário de Produtos de Limpeza + Tábua Embutida",
        acabamento: "MDF Branco Supremo Rattan",
        ferragens: "Dobradiças Soft-Close",
        status: "Concluído",
      },
    ],
    gesso: [
      {
        id: "gl-1",
        tipoForro: "Forro Drywall RU com Alçapão de Inspeção para Aquecedor",
        cortineiroIluminado: false,
        tabicaSombra: false,
        espessura: "12.5 mm",
        status: "Concluído",
      },
    ],
  },
  {
    id: "garagem",
    nome: "Garagem & Carregador elétrico EV",
    categoria: "Acesso / Externa",
    icon: Car,
    percentualConcluido: 92,
    faseAtual: "Instalação do Wallbox EV 22kW & Epóxi no Piso",
    custoOrcado: 60000,
    custoRealizado: 54000,
    bannerFoto:
      "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&auto=format&fit=crop&q=80",
    checklist: [
      {
        id: "cg1",
        task: "Piso em Concreto Polido com pintura Epóxi cinza",
        feito: true,
        responsavel: "Equipe de Pisos Industriais",
      },
      {
        id: "cg2",
        task: "Infraestrutura trifásica reforçada para carregador elétrico",
        feito: true,
        responsavel: "Eletricista Viana",
      },
      {
        id: "cg3",
        task: "Instalação do Wallbox Volvo 22kW",
        feito: true,
        responsavel: "Técnico EV Charge",
      },
      {
        id: "cg4",
        task: "Portão basculante automatizado ultrarrápido",
        feito: false,
        responsavel: "Serralheria Modelo",
      },
    ],
    custos: [
      {
        id: "cg-1",
        descricao: "Piso Epóxi Autonivelante de Alta Resistência",
        categoria: "Pisos",
        orcado: 20000,
        gasto: 19000,
      },
      {
        id: "cg-2",
        descricao: "Wallbox Carregador Elétrico 22kW Trifásico",
        categoria: "Elétrica Especial",
        orcado: 15000,
        gasto: 13500,
      },
    ],
    fotos: [
      {
        id: "fg-1",
        url: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=500&auto=format&fit=crop&q=60",
        legenda: "Piso epóxi concluído com demarcação de vagas",
        data: "2026-07-15",
        fase: "Acabamento",
      },
    ],
    projetos: [
      {
        id: "pg-1",
        nome: "ELE-GARAGEM-EV-WALLBOX.pdf",
        tipo: "Elétrico",
        versao: "v2.0",
        dataAtualizacao: "2026-05-30",
        arquivoSize: "3.5 MB",
      },
    ],
    pendencias: [
      {
        id: "pen-g1",
        descricao: "Configurar aplicativo Wi-Fi do Wallbox para medição de energia",
        prioridade: "Baixa",
        responsavel: "Técnico EV Charge",
        status: "Pendente",
        prazo: "2026-08-05",
      },
    ],
    cronograma: [
      {
        id: "cr-g1",
        etapa: "Concretagem do Piso e Pintura Epóxi",
        inicio: "2026-05-01",
        fim: "2026-05-20",
        progresso: 100,
        status: "Concluído",
      },
    ],
    materiais: [
      {
        id: "mg-1",
        nome: "Wallbox EV 22kW Type 2",
        quantidade: "1 unid",
        fornecedor: "Volvo Cars Accessories",
        statusEntrega: "Entregue",
      },
    ],
    iluminacao: [
      {
        id: "ilg-1",
        circuito: "C01 - Perfil LED Sobreposto Garagem",
        tipo: "Perfil LED",
        modelo: "Perfil Industrial Embutido 4000K",
        temperaturaCor: "4000K Neutra",
        dimerizavel: false,
        quantidade: 6,
      },
    ],
    tomadas: [
      {
        id: "tg-1",
        localizacao: "Estação Carregamento EV",
        tipo: "20A",
        voltagem: "220V",
        quantidade: 1,
      },
    ],
    hidraulica: [
      {
        id: "hg-1",
        ponto: "Torneira de Jardim / Lavagem de Veículos",
        especificacao: "Torneira Antifurto Inox 3/4",
        aguaQuente: false,
        pressaoReq: "20 mca",
        status: "Instalado",
      },
    ],
    marcenaria: [],
    gesso: [],
  },
  {
    id: "area_gourmet",
    nome: "Área Gourmet Externa & Varanda",
    categoria: "Lazer / Social",
    icon: Flame,
    percentualConcluido: 55,
    faseAtual: "Assentamento de Revestimento Refratário na Churrasqueira",
    custoOrcado: 85000,
    custoRealizado: 62000,
    bannerFoto:
      "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=800&auto=format&fit=crop&q=80",
    checklist: [
      {
        id: "cag1",
        task: "Churrasqueira a gás Scheer de embutir instalada",
        feito: true,
        responsavel: "Scheer Churrasqueiras",
      },
      {
        id: "cag2",
        task: "Bancada em Granito Escovado Via Lactea",
        feito: true,
        responsavel: "Marmoraria Elite",
      },
      {
        id: "cag3",
        task: "Instalação de chopeira de 2 bicos e cervejeira",
        feito: false,
        responsavel: "Eletricista Viana",
      },
      {
        id: "cag4",
        task: "Fechamento de varanda em vidro sistema Reiki",
        feito: false,
        responsavel: "Vidraçaria VidroGass",
      },
    ],
    custos: [
      {
        id: "cag-1",
        descricao: "Churrasqueira Inox Scheer Parrilla automatizada",
        categoria: "Equipamentos",
        orcado: 28000,
        gasto: 28000,
      },
      {
        id: "cag-2",
        descricao: "Fechamento de Sacada Reiki Vidro 10mm",
        categoria: "Vidros",
        orcado: 25000,
        gasto: 18000,
      },
    ],
    fotos: [
      {
        id: "fag-1",
        url: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=500&auto=format&fit=crop&q=60",
        legenda: "Parrilla instalada e bancada de granito escovado",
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
        arquivoSize: "7.0 MB",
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
        etapa: "Assentamento de Refratário e Exaustão",
        inicio: "2026-07-01",
        fim: "2026-07-28",
        progresso: 80,
        status: "Em Andamento",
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
    iluminacao: [
      {
        id: "ilag-1",
        circuito: "C01 - Pendentes sobre o Balcão Gourmet",
        tipo: "Pendente",
        modelo: "Pendente Rattan Artesanal Warm",
        temperaturaCor: "2700K Warm",
        dimerizavel: true,
        quantidade: 3,
      },
    ],
    tomadas: [
      {
        id: "tag-1",
        localizacao: "Balcão Gourmet (Chopeira & Cooktop)",
        tipo: "20A",
        voltagem: "220V",
        quantidade: 4,
      },
    ],
    hidraulica: [
      {
        id: "hag-1",
        ponto: "Ponto para Chopeira & Cuba de Apoio Inox",
        especificacao: "Ponto Água Fria + Dreno Direto de Cervejeira",
        aguaQuente: true,
        pressaoReq: "20 mca",
        status: "Instalado",
      },
    ],
    marcenaria: [
      {
        id: "marag-1",
        modulo: "Móvel sob a bancada em Alumínio Ripado Amadeirado",
        acabamento: "Resistente ao Sol e Chuva",
        ferragens: "Inox 316 Anticorrosão",
        status: "Em Fabricação",
      },
    ],
    gesso: [
      {
        id: "gag-1",
        tipoForro: "Forro de Madeira Cumaru com Iluminação Embutida",
        cortineiroIluminado: false,
        tabicaSombra: true,
        espessura: "20 mm",
        status: "Em Andamento",
      },
    ],
  },
  {
    id: "piscina",
    nome: "Piscina Aquecida & Deck de Madeira",
    categoria: "Lazer / Aquático",
    icon: Waves,
    percentualConcluido: 80,
    faseAtual: "Assentamento da Pedra Hijau & Teste de Hidromassagem",
    custoOrcado: 120000,
    custoRealizado: 102000,
    bannerFoto:
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800&auto=format&fit=crop&q=80",
    checklist: [
      {
        id: "cp1",
        task: "Escavação, armação de ferro e concretagem projetada",
        feito: true,
        responsavel: "Empreiteira Concrepiscina",
      },
      {
        id: "cp2",
        task: "Impermeabilização com argamassa polimérica bi-componente",
        feito: true,
        responsavel: "Engenheiro Rodrigo",
      },
      {
        id: "cp3",
        task: "Assentamento de pedra verde Hijau vulcânica 10x10",
        feito: true,
        responsavel: "Azulejista Antonio",
      },
      {
        id: "cp4",
        task: "Bomba de calor Rinnai para aquecimento solar/elétrico",
        feito: false,
        responsavel: "Técnico de Piscinas",
      },
    ],
    custos: [
      {
        id: "cp-1",
        descricao: "Revestimento Pedra Hijau Vulcânica 10x10",
        categoria: "Revestimentos",
        orcado: 32000,
        gasto: 31000,
      },
      {
        id: "cp-2",
        descricao: "Trocador de Calor Rinnai + Filtro Jacuzzi",
        categoria: "Maquinário",
        orcado: 28000,
        gasto: 26000,
      },
      {
        id: "cp-3",
        descricao: "Deck em Madeira Cumaru 100% Seca",
        categoria: "Madeiramento",
        orcado: 35000,
        gasto: 30000,
      },
    ],
    fotos: [
      {
        id: "fp-1",
        url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=500&auto=format&fit=crop&q=60",
        legenda: "Assentamento de Pedra Hijau na prainha da piscina",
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
        arquivoSize: "8.4 MB",
      },
    ],
    pendencias: [
      {
        id: "pen-p1",
        descricao: "Instalar transformador de segurança de 12V para refletores subaquáticos",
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
        etapa: "Instalação da Casa de Bombas e Deck",
        inicio: "2026-06-16",
        fim: "2026-08-05",
        progresso: 75,
        status: "Em Andamento",
      },
    ],
    materiais: [
      {
        id: "mp-1",
        nome: "Pedra Hijau Palimanan 10x10",
        quantidade: "110 m²",
        fornecedor: "Palimanan Revestimentos",
        statusEntrega: "Entregue",
      },
    ],
    iluminacao: [
      {
        id: "ilp-1",
        circuito: "C01 - Refletores Subaquáticos RGBW 12V",
        tipo: "Spot Embutido",
        modelo: "Projetor LED Inox IP68 12V",
        temperaturaCor: "RGBW Automação",
        dimerizavel: true,
        quantidade: 6,
      },
    ],
    tomadas: [
      { id: "tp-1", localizacao: "Casa de Bombas", tipo: "20A", voltagem: "220V", quantidade: 4 },
    ],
    hidraulica: [
      {
        id: "hp-1",
        ponto: "Bicos de Hidromassagem + Dispositivo de Aspiração",
        especificacao: "Tubulação PVC Rígido PN10 Tigre",
        aguaQuente: true,
        pressaoReq: "30 mca",
        status: "Testado",
      },
    ],
    marcenaria: [],
    gesso: [],
  },
  {
    id: "jardim",
    nome: "Jardim & Paisagismo Externo",
    categoria: "Externa / Paisagismo",
    icon: Trees,
    percentualConcluido: 40,
    faseAtual: "Preparação do Solo & Irrigação Automatizada",
    custoOrcado: 45000,
    custoRealizado: 22000,
    bannerFoto:
      "https://images.unsplash.com/photo-1558904541-efa8c1968332?w=800&auto=format&fit=crop&q=80",
    checklist: [
      {
        id: "cj1",
        task: "Nivelamento de terra preta e adubação orgânica",
        feito: true,
        responsavel: "Equipe Paisagismo",
      },
      {
        id: "cj2",
        task: "Instalação da rede de irrigação RainBird por gotejamento",
        feito: true,
        responsavel: "RainBird Técnico",
      },
      {
        id: "cj3",
        task: "Plantio de Palmeira Bisnamarkia e Jabuticabeira Sabará",
        feito: false,
        responsavel: "Paisagista Juliana",
      },
      {
        id: "cj4",
        task: "Balizadores e espetos de jardim 3000K instalados",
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
        gasto: 12000,
      },
      {
        id: "cj-2",
        descricao: "Sistema de Irrigação Automatizado RainBird",
        categoria: "Automação",
        orcado: 12000,
        gasto: 10000,
      },
    ],
    fotos: [
      {
        id: "fj-1",
        url: "https://images.unsplash.com/photo-1558904541-efa8c1968332?w=500&auto=format&fit=crop&q=60",
        legenda: "Passagem das tubulações subterrâneas de irrigação",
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
        arquivoSize: "12.5 MB",
      },
    ],
    pendencias: [
      {
        id: "pen-j1",
        descricao: "Aguardar entrega das Palmeiras adultas de caminhão guindaste",
        prioridade: "Média",
        responsavel: "Viveiro Verde",
        status: "Pendente",
        prazo: "2026-08-08",
      },
    ],
    cronograma: [
      {
        id: "cr-j1",
        etapa: "Infraestrutura de Irrigação e Drenagem",
        inicio: "2026-07-10",
        fim: "2026-07-26",
        progresso: 90,
        status: "Em Andamento",
      },
      {
        id: "cr-j2",
        etapa: "Plantio de Grande Porte e Gramado",
        inicio: "2026-07-27",
        fim: "2026-08-15",
        progresso: 10,
        status: "Não Iniciado",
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
    iluminacao: [
      {
        id: "ilj-1",
        circuito: "C01 - Espetos de Jardim para Palmeiras",
        tipo: "Spot Embutido",
        modelo: "Espeto de Solo IP67 Anti-Ofuscante",
        temperaturaCor: "2700K Warm",
        dimerizavel: true,
        quantidade: 12,
      },
    ],
    tomadas: [
      {
        id: "tj-1",
        localizacao: "Pergolado / Canteiro de Flores",
        tipo: "10A",
        voltagem: "110V",
        quantidade: 2,
      },
    ],
    hidraulica: [
      {
        id: "hj-1",
        ponto: "Eletroválvulas de Irrigação Automatizada",
        especificacao: "Controlador Wi-Fi RainBird com Sensor de Chuva",
        aguaQuente: false,
        pressaoReq: "25 mca",
        status: "Instalado",
      },
    ],
    marcenaria: [],
    gesso: [],
  },
];

export function AmbientesPaginaIndividual() {
  const [selectedRoomId, setSelectedRoomId] = useState<RoomId>("sala");
  const [activeSubTab, setActiveSubTab] = useState<RoomDetailSubTab>("checklist");

  // Filter state for Checklist / Tasks
  const [checklistFilterDone, setChecklistFilterDone] = useState<boolean | null>(null);

  // Get current active room object
  const currentRoom = useMemo(() => {
    return ROOMS_DATA.find((r) => r.id === selectedRoomId) || ROOMS_DATA[0];
  }, [selectedRoomId]);

  // Overall statistics
  const totalAvgProgress = Math.round(
    ROOMS_DATA.reduce((acc, r) => acc + r.percentualConcluido, 0) / ROOMS_DATA.length,
  );

  const totalSpentAll = ROOMS_DATA.reduce((acc, r) => acc + r.custoRealizado, 0);
  const totalBudgetOption = ROOMS_DATA.reduce((acc, r) => acc + r.custoOrcado, 0);

  // Toggle checklist item local state
  const [roomsState, setRoomsState] = useState<RoomCompletoData[]>(ROOMS_DATA);

  const activeRoomData = useMemo(() => {
    return roomsState.find((r) => r.id === selectedRoomId) || roomsState[0];
  }, [roomsState, selectedRoomId]);

  const handleToggleChecklist = (taskId: string) => {
    setRoomsState((prev) =>
      prev.map((r) => {
        if (r.id !== selectedRoomId) return r;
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
        };
      }),
    );
    toast.success("Status do checklist atualizado com sucesso!");
  };

  const handleAddChecklistTask = (taskText: string) => {
    if (!taskText.trim()) return;
    setRoomsState((prev) =>
      prev.map((r) => {
        if (r.id !== selectedRoomId) return r;
        const newTask: ChecklistTask = {
          id: `task-${Date.now()}`,
          task: taskText,
          feito: false,
          responsavel: "Engenharia de Obra",
        };
        return {
          ...r,
          checklist: [...r.checklist, newTask],
        };
      }),
    );
    toast.success("Nova tarefa adicionada ao checklist do ambiente!");
  };

  return (
    <PageShell
      title="Gestão por Ambiente · Páginas Individuais"
      subtitle="Visualização técnica e gerencial completa para cada ambiente da obra: Sala, Cozinha, Quartos, Banheiros, Lavanderia, Garagem, Área Gourmet, Piscina e Jardim."
      actions={
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              toast.info("Gerando relatório completo em PDF do ambiente atual...");
              setTimeout(() => {
                toast.success(`Relatório de "${currentRoom.nome}" exportado!`);
              }, 1200);
            }}
            className="rounded-xl h-9 text-xs gap-1.5 border-border/60 hover:bg-muted/40 cursor-pointer"
          >
            <Download className="h-4 w-4 text-amber-500" /> Relatório PDF do Ambiente
          </Button>

          <Button
            size="sm"
            onClick={() => {
              const taskName = prompt(`Nova tarefa para o ambiente "${currentRoom.nome}":`);
              if (taskName) handleAddChecklistTask(taskName);
            }}
            className="rounded-xl h-9 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm gap-1.5 cursor-pointer"
          >
            <Plus className="h-4 w-4" /> Nova Pendência / Checklist
          </Button>
        </div>
      }
    >
      {/* Top Global Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Total de Ambientes"
          value={`${ROOMS_DATA.length} Cômodos`}
          sub="100% da área útil mapeada"
          icon={Home}
          tone="gold"
        />
        <KpiCard
          label="Prontidão Média Global"
          value={`${totalAvgProgress}%`}
          isPositive={true}
          sub="Avanço físico de obra em canteiro"
          bar={totalAvgProgress}
          icon={Layers}
          tone="emerald"
        />
        <KpiCard
          label="Orçamento Acumulado"
          value={`R$ ${(totalSpentAll / 1000).toFixed(1)}k`}
          sub={`Orçado total: R$ ${(totalBudgetOption / 1000).toFixed(1)}k`}
          icon={DollarSign}
          tone="emerald"
        />
        <KpiCard
          label="Ambiente em Foco"
          value={activeRoomData.nome.split(" ")[0]}
          sub={`${activeRoomData.percentualConcluido}% concluído · ${activeRoomData.faseAtual}`}
          icon={Sparkles}
          tone="amber"
        />
      </div>

      {/* SELECTOR DE AMBIENTES (ROOM SWITCHER TABS) */}
      <GlassCard className="p-3 space-y-3">
        <div className="flex items-center justify-between border-b border-border/40 pb-2">
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-muted-foreground flex items-center gap-1.5">
            <Grid className="h-3.5 w-3.5 text-amber-500" /> Selecione o Ambiente para Detalhamento:
          </span>
          <span className="text-xs font-mono font-bold text-amber-500">
            {activeRoomData.percentualConcluido}% Concluído
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-2">
          {ROOMS_DATA.map((room) => {
            const Icon = room.icon;
            const isSelected = selectedRoomId === room.id;

            return (
              <button
                key={room.id}
                onClick={() => setSelectedRoomId(room.id)}
                className={`flex flex-col items-center justify-center p-2.5 rounded-2xl border text-center transition-all cursor-pointer space-y-1.5 relative overflow-hidden ${
                  isSelected
                    ? "bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-lg shadow-amber-500/20 scale-105"
                    : "bg-muted/20 border-border/40 text-muted-foreground hover:text-foreground hover:bg-muted/40"
                }`}
              >
                <Icon className={`h-5 w-5 ${isSelected ? "text-slate-950" : "text-amber-500"}`} />
                <span className="text-[11px] font-bold leading-tight truncate w-full">
                  {room.nome.split(" ")[0]}
                </span>

                <div className="w-full bg-slate-950/20 rounded-full h-1 overflow-hidden mt-1">
                  <div
                    className={`h-full ${isSelected ? "bg-slate-950" : "bg-amber-500"}`}
                    style={{ width: `${room.percentualConcluido}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </GlassCard>

      {/* INDIVIDUAL ROOM HEADER BANNER */}
      <div className="relative rounded-3xl overflow-hidden border border-border/60 bg-card shadow-xl space-y-0">
        <div className="relative h-48 sm:h-64 w-full overflow-hidden">
          <img
            src={activeRoomData.bannerFoto}
            alt={activeRoomData.nome}
            className="w-full h-full object-cover brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

          <div className="absolute bottom-4 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="bg-amber-500/20 border-amber-500/40 text-amber-400 font-mono text-[10px] uppercase font-bold"
                >
                  {activeRoomData.categoria}
                </Badge>
                <Badge
                  variant="outline"
                  className="bg-emerald-500/20 border-emerald-500/40 text-emerald-400 font-mono text-[10px] uppercase font-bold"
                >
                  Fase: {activeRoomData.faseAtual}
                </Badge>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground drop-shadow-md">
                {activeRoomData.nome}
              </h2>
            </div>

            <div className="bg-background/80 backdrop-blur-md p-3 rounded-2xl border border-border/60 min-w-[200px] space-y-2">
              <div className="flex items-center justify-between text-xs font-mono font-bold">
                <span className="text-muted-foreground">Progresso do Cômodo:</span>
                <span className="text-amber-500 font-extrabold text-sm">
                  {activeRoomData.percentualConcluido}%
                </span>
              </div>
              <Progress value={activeRoomData.percentualConcluido} className="h-2" />
              <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground pt-1 border-t border-border/40">
                <span>
                  Gasto:{" "}
                  <strong className="text-foreground">
                    R$ {(activeRoomData.custoRealizado / 1000).toFixed(1)}k
                  </strong>
                </span>
                <span>Orçado: R$ {(activeRoomData.custoOrcado / 1000).toFixed(1)}k</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ROOM SUB-TABS NAVIGATION BAR (ALL 12 DETAILED DIMENSIONS) */}
      <GlassCard className="p-2">
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none pb-1">
          {[
            {
              id: "checklist",
              label: "Checklist",
              icon: ListChecks,
              badge:
                activeRoomData.checklist.filter((c) => c.feito).length +
                "/" +
                activeRoomData.checklist.length,
            },
            { id: "custos", label: "Custos", icon: DollarSign },
            {
              id: "fotos",
              label: "Fotos",
              icon: Camera,
              badge: activeRoomData.fotos.length.toString(),
            },
            {
              id: "projetos",
              label: "Projetos (Blueprints)",
              icon: FileText,
              badge: activeRoomData.projetos.length.toString(),
            },
            {
              id: "pendencias",
              label: "Pendências",
              icon: AlertTriangle,
              badge: activeRoomData.pendencias.length.toString(),
            },
            { id: "cronograma", label: "Cronograma", icon: Calendar },
            { id: "materiais", label: "Materiais", icon: Boxes },
            { id: "iluminacao", label: "Iluminação", icon: Zap },
            { id: "tomadas", label: "Tomadas & Elétrica", icon: Plug },
            { id: "hidraulica", label: "Hidráulica", icon: Droplets },
            { id: "marcenaria", label: "Marcenaria", icon: Armchair },
            { id: "gesso", label: "Gesso & Forro", icon: Layers },
          ].map((sub) => {
            const Icon = sub.icon;
            const isActive = activeSubTab === sub.id;

            return (
              <button
                key={sub.id}
                onClick={() => setActiveSubTab(sub.id as RoomDetailSubTab)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? "bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{sub.label}</span>
                {sub.badge && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                      isActive
                        ? "bg-slate-950/20 text-slate-950 font-bold"
                        : "bg-muted/60 text-muted-foreground"
                    }`}
                  >
                    {sub.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </GlassCard>

      {/* SUB-TAB CONTENT 1: CHECKLIST */}
      {activeSubTab === "checklist" && (
        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between border-b border-border/40 pb-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-amber-500">
                Checklist de Verificação do Cômodo
              </p>
              <h3 className="font-display text-xl font-bold text-foreground">
                Tarefas Executivas · {activeRoomData.nome}
              </h3>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="text-muted-foreground">Progresso das Tarefas:</span>
              <Badge
                variant="outline"
                className="border-emerald-500/30 text-emerald-500 bg-emerald-500/10 font-bold"
              >
                {activeRoomData.checklist.filter((c) => c.feito).length} /{" "}
                {activeRoomData.checklist.length} Concluídas
              </Badge>
            </div>
          </div>

          <div className="space-y-2">
            {activeRoomData.checklist.map((item) => (
              <div
                key={item.id}
                onClick={() => handleToggleChecklist(item.id)}
                className={`p-3.5 rounded-2xl border flex items-center justify-between text-xs cursor-pointer transition-all ${
                  item.feito
                    ? "bg-emerald-500/10 border-emerald-500/30 text-foreground"
                    : "bg-muted/20 border-border/40 hover:bg-muted/30 text-foreground"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`h-5 w-5 rounded-lg flex items-center justify-center border ${
                      item.feito
                        ? "bg-emerald-500 border-emerald-400 text-slate-950"
                        : "border-border/60 bg-background"
                    }`}
                  >
                    {item.feito && <CheckCircle2 className="h-3.5 w-3.5 font-bold" />}
                  </div>
                  <div>
                    <span
                      className={`font-semibold ${item.feito ? "line-through text-muted-foreground" : "text-foreground"}`}
                    >
                      {item.task}
                    </span>
                    <p className="text-[10px] text-muted-foreground font-mono">
                      Responsável: {item.responsavel}
                    </p>
                  </div>
                </div>

                <Badge
                  variant="outline"
                  className={`font-mono text-[10px] ${
                    item.feito
                      ? "border-emerald-500/30 text-emerald-500"
                      : "border-amber-500/30 text-amber-500"
                  }`}
                >
                  {item.feito ? "Concluído" : "Pendente"}
                </Badge>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* SUB-TAB CONTENT 2: CUSTOS */}
      {activeSubTab === "custos" && (
        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between border-b border-border/40 pb-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-emerald-500">
                Orçamento e Execução Financeira
              </p>
              <h3 className="font-display text-xl font-bold text-foreground">
                Custos Detalhados · {activeRoomData.nome}
              </h3>
            </div>
            <div className="text-right font-mono text-xs">
              <p className="text-muted-foreground">Total Gasto neste Cômodo:</p>
              <p className="text-lg font-bold text-emerald-400">
                R$ {activeRoomData.custoRealizado.toLocaleString("pt-BR")}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-border/40 text-muted-foreground uppercase text-[10px] bg-muted/30">
                  <th className="py-2.5 px-3">Descrição do Item</th>
                  <th className="py-2.5 px-3">Categoria</th>
                  <th className="py-2.5 px-3 text-right">Orçado</th>
                  <th className="py-2.5 px-3 text-right">Realizado</th>
                  <th className="py-2.5 px-3 text-right">Desvio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/30">
                {activeRoomData.custos.map((c) => {
                  const diff = c.realizado - c.orcado;
                  const isOver = diff > 0;

                  return (
                    <tr key={c.id} className="hover:bg-muted/20">
                      <td className="py-3 px-3 font-bold text-foreground">{c.descricao}</td>
                      <td className="py-3 px-3 text-muted-foreground font-sans">{c.categoria}</td>
                      <td className="py-3 px-3 text-right text-muted-foreground">
                        R$ {c.orcado.toLocaleString("pt-BR")}
                      </td>
                      <td className="py-3 px-3 text-right font-bold text-emerald-400">
                        R$ {c.realizado.toLocaleString("pt-BR")}
                      </td>
                      <td
                        className={`py-3 px-3 text-right font-bold ${isOver ? "text-rose-500" : "text-emerald-400"}`}
                      >
                        {diff === 0
                          ? "R$ 0,00"
                          : `${isOver ? "+" : ""}R$ ${diff.toLocaleString("pt-BR")}`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}

      {/* SUB-TAB CONTENT 3: FOTOS */}
      {activeSubTab === "fotos" && (
        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between border-b border-border/40 pb-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-amber-500">
                Diário Fotográfico de Avanço
              </p>
              <h3 className="font-display text-xl font-bold text-foreground">
                Galeria de Fotos · {activeRoomData.nome}
              </h3>
            </div>
            <Button
              size="sm"
              onClick={() =>
                toast.info("Simulação: Foto capturada e anexada à galeria do ambiente!")
              }
              className="h-8 text-xs font-semibold bg-amber-500 text-slate-950 hover:bg-amber-600 rounded-xl gap-1.5 cursor-pointer"
            >
              <Camera className="h-3.5 w-3.5" /> Adicionar Foto da Obra
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeRoomData.fotos.map((f) => (
              <div
                key={f.id}
                className="group relative rounded-2xl overflow-hidden border border-border/50 bg-muted/20 space-y-2 p-2 hover:border-amber-500/40 transition-all"
              >
                <div className="relative h-44 w-full rounded-xl overflow-hidden">
                  <img
                    src={f.url}
                    alt={f.legenda}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-2 left-2 bg-slate-950/80 text-amber-400 font-mono text-[9px]">
                    Fase: {f.fase}
                  </Badge>
                </div>
                <div className="px-1 space-y-0.5">
                  <p className="text-xs font-bold text-foreground truncate">{f.legenda}</p>
                  <p className="text-[10px] font-mono text-muted-foreground flex items-center gap-1">
                    <Calendar className="h-3 w-3 text-amber-500" /> {f.data}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* SUB-TAB CONTENT 4: PROJETOS (BLUEPRINTS) */}
      {activeSubTab === "projetos" && (
        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between border-b border-border/40 pb-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-amber-500">
                Pranchas e Projetos Executivos
              </p>
              <h3 className="font-display text-xl font-bold text-foreground">
                Arquivos DWG & PDF · {activeRoomData.nome}
              </h3>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => toast.info("Simulação: Selecionar arquivo DWG/PDF do computador.")}
              className="h-8 text-xs font-semibold rounded-xl border-border/60 cursor-pointer"
            >
              + Anexar Nova Prancha DWG/PDF
            </Button>
          </div>

          <div className="space-y-2">
            {activeRoomData.projetos.map((p) => (
              <div
                key={p.id}
                className="p-3.5 rounded-2xl border border-border/40 bg-muted/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-500">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-foreground">{p.nome}</h5>
                    <p className="text-[10px] text-muted-foreground font-mono">
                      Tipo: <strong className="text-foreground">{p.tipo}</strong> · Versão:{" "}
                      {p.versao} · Tamanho: {p.arquivoSize}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-muted-foreground">
                    Atualizado em: {p.dataAtualizacao}
                  </span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => toast.success(`Download de "${p.nome}" iniciado!`)}
                    className="h-7 text-[10px] rounded-lg border-border/60 hover:bg-amber-500 hover:text-slate-950 font-bold cursor-pointer"
                  >
                    <Download className="h-3 w-3" /> Baixar Prancha
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* SUB-TAB CONTENT 5: PENDÊNCIAS */}
      {activeSubTab === "pendencias" && (
        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between border-b border-border/40 pb-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-rose-500">
                Punch List & Controle de Qualidade
              </p>
              <h3 className="font-display text-xl font-bold text-foreground">
                Pendências Registradas · {activeRoomData.nome}
              </h3>
            </div>
            <Badge
              variant="outline"
              className="border-rose-500/30 text-rose-500 bg-rose-500/10 font-mono text-[10px]"
            >
              {activeRoomData.pendencias.length} Itens em Aberto
            </Badge>
          </div>

          <div className="space-y-2">
            {activeRoomData.pendencias.map((pen) => (
              <div
                key={pen.id}
                className="p-3.5 rounded-2xl border border-rose-500/30 bg-rose-500/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  <AlertTriangle className="h-5 w-5 text-rose-500 shrink-0" />
                  <div>
                    <h5 className="font-bold text-foreground">{pen.descricao}</h5>
                    <p className="text-[10px] text-muted-foreground font-mono">
                      Responsável: <strong className="text-foreground">{pen.responsavel}</strong> ·
                      Prazo: {pen.prazo}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className={`font-mono text-[10px] ${
                      pen.prioridade === "Alta"
                        ? "border-rose-500 text-rose-500 bg-rose-500/20"
                        : "border-amber-500 text-amber-500"
                    }`}
                  >
                    Prioridade {pen.prioridade}
                  </Badge>
                  <Button
                    size="sm"
                    onClick={() => toast.success("Pendência marcada como resolvida!")}
                    className="h-7 text-[10px] rounded-lg bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-600 cursor-pointer"
                  >
                    Dar Baixa
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* SUB-TAB CONTENT 6: CRONOGRAMA */}
      {activeSubTab === "cronograma" && (
        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between border-b border-border/40 pb-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-amber-500">
                Linha do Tempo de Execução
              </p>
              <h3 className="font-display text-xl font-bold text-foreground">
                Cronograma Físico · {activeRoomData.nome}
              </h3>
            </div>
          </div>

          <div className="space-y-3">
            {activeRoomData.cronograma.map((cr) => (
              <div
                key={cr.id}
                className="p-3.5 rounded-2xl border border-border/40 bg-muted/20 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <h5 className="font-bold text-foreground">{cr.etapa}</h5>
                  <Badge
                    variant="outline"
                    className={`font-mono text-[10px] ${
                      cr.status === "Concluído"
                        ? "border-emerald-500/30 text-emerald-500 bg-emerald-500/10"
                        : cr.status === "Em Andamento"
                          ? "border-amber-500/30 text-amber-500 bg-amber-500/10"
                          : "border-muted-foreground text-muted-foreground"
                    }`}
                  >
                    {cr.status} ({cr.progresso}%)
                  </Badge>
                </div>

                <Progress value={cr.progresso} className="h-1.5" />

                <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground pt-1">
                  <span>Início: {cr.inicio}</span>
                  <span>Término Previsto: {cr.fim}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* SUB-TAB CONTENT 7: MATERIAIS */}
      {activeSubTab === "materiais" && (
        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between border-b border-border/40 pb-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-amber-500">
                Insumos Alocados e Entregas
              </p>
              <h3 className="font-display text-xl font-bold text-foreground">
                Materiais Destinados a este Ambiente
              </h3>
            </div>
          </div>

          <div className="space-y-2">
            {activeRoomData.materiais.map((m) => (
              <div
                key={m.id}
                className="p-3 rounded-2xl border border-border/40 bg-muted/20 flex items-center justify-between text-xs"
              >
                <div>
                  <h5 className="font-bold text-foreground">{m.nome}</h5>
                  <p className="text-[10px] text-muted-foreground font-mono">
                    Quantidade: <strong className="text-foreground">{m.quantidade}</strong> ·
                    Fornecedor: {m.fornecedor}
                  </p>
                </div>

                <Badge
                  variant="outline"
                  className={`font-mono text-[10px] ${
                    m.statusEntrega === "Entregue"
                      ? "border-emerald-500/30 text-emerald-500 bg-emerald-500/10"
                      : "border-amber-500/30 text-amber-500 bg-amber-500/10"
                  }`}
                >
                  {m.statusEntrega}
                </Badge>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* SUB-TAB CONTENT 8: ILUMINAÇÃO */}
      {activeSubTab === "iluminacao" && (
        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between border-b border-border/40 pb-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-amber-500">
                Luminotécnica & Circuitos
              </p>
              <h3 className="font-display text-xl font-bold text-foreground">
                Especificação de Iluminação · {activeRoomData.nome}
              </h3>
            </div>
          </div>

          <div className="space-y-2">
            {activeRoomData.iluminacao.map((il) => (
              <div
                key={il.id}
                className="p-3.5 rounded-2xl border border-border/40 bg-muted/20 space-y-1.5 text-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-amber-500" />
                    <span className="font-bold text-foreground">{il.circuito}</span>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-amber-500/30 text-amber-500 font-mono text-[10px]"
                  >
                    {il.quantidade} unidades / m
                  </Badge>
                </div>

                <p className="text-muted-foreground font-mono text-[11px]">
                  Modelo: <strong className="text-foreground">{il.modelo}</strong> · Temp:{" "}
                  <span className="text-amber-400 font-bold">{il.temperaturaCor}</span> ·
                  Dimerizável: {il.dimerizavel ? "Sim (Lutron/Zigbee)" : "Não"}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* SUB-TAB CONTENT 9: TOMADAS & ELÉTRICA */}
      {activeSubTab === "tomadas" && (
        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between border-b border-border/40 pb-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-amber-500">
                Pontos Elétricos e Tomadas
              </p>
              <h3 className="font-display text-xl font-bold text-foreground">
                Mapeamento Elétrico · {activeRoomData.nome}
              </h3>
            </div>
          </div>

          <div className="space-y-2">
            {activeRoomData.tomadas.map((t) => (
              <div
                key={t.id}
                className="p-3.5 rounded-2xl border border-border/40 bg-muted/20 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <Plug className="h-4 w-4 text-amber-500" />
                  <div>
                    <h5 className="font-bold text-foreground">{t.localizacao}</h5>
                    <p className="text-[10px] text-muted-foreground font-mono">
                      Tipo: <strong className="text-foreground">{t.tipo}</strong> · Voltagem:{" "}
                      {t.voltagem}
                    </p>
                  </div>
                </div>

                <Badge
                  variant="outline"
                  className="border-amber-500/30 text-amber-500 font-mono text-[10px]"
                >
                  {t.quantidade} pontos
                </Badge>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* SUB-TAB CONTENT 10: HIDRÁULICA */}
      {activeSubTab === "hidraulica" && (
        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between border-b border-border/40 pb-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-amber-500">
                Pontos de Água, Esgoto & Gás
              </p>
              <h3 className="font-display text-xl font-bold text-foreground">
                Rede Hidráulica · {activeRoomData.nome}
              </h3>
            </div>
          </div>

          {activeRoomData.hidraulica.length === 0 ? (
            <p className="text-xs text-muted-foreground font-mono p-4 text-center">
              Este ambiente não possui instalações hidráulicas diretas registradas.
            </p>
          ) : (
            <div className="space-y-2">
              {activeRoomData.hidraulica.map((h) => (
                <div
                  key={h.id}
                  className="p-3.5 rounded-2xl border border-border/40 bg-muted/20 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <Droplets className="h-4 w-4 text-amber-500" />
                    <div>
                      <h5 className="font-bold text-foreground">{h.ponto}</h5>
                      <p className="text-[10px] text-muted-foreground font-mono">
                        {h.especificacao} · Água Quente:{" "}
                        {h.aguaQuente ? "Sim (Solar/Rinnai)" : "Apenas Fria"}
                      </p>
                    </div>
                  </div>

                  <Badge
                    variant="outline"
                    className="border-emerald-500/30 text-emerald-500 font-mono text-[10px]"
                  >
                    Status: {h.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      )}

      {/* SUB-TAB CONTENT 11: MARCENARIA */}
      {activeSubTab === "marcenaria" && (
        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between border-b border-border/40 pb-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-amber-500">
                Móveis Sob Medida e Acabamentos
              </p>
              <h3 className="font-display text-xl font-bold text-foreground">
                Marcenaria Fina · {activeRoomData.nome}
              </h3>
            </div>
          </div>

          {activeRoomData.marcenaria.length === 0 ? (
            <p className="text-xs text-muted-foreground font-mono p-4 text-center">
              Nenhum móvel sob medida cadastrado para este ambiente.
            </p>
          ) : (
            <div className="space-y-2">
              {activeRoomData.marcenaria.map((m) => (
                <div
                  key={m.id}
                  className="p-3.5 rounded-2xl border border-border/40 bg-muted/20 space-y-1 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-foreground">{m.modulo}</h5>
                    <Badge
                      variant="outline"
                      className="border-amber-500/30 text-amber-500 font-mono text-[10px]"
                    >
                      {m.status}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-muted-foreground font-mono">
                    Acabamento: <strong className="text-foreground">{m.acabamento}</strong> ·
                    Ferragens: {m.ferragens}
                  </p>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      )}

      {/* SUB-TAB CONTENT 12: GESSO & FORRO */}
      {activeSubTab === "gesso" && (
        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between border-b border-border/40 pb-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-amber-500">
                Forro Drywall & Cortineiros
              </p>
              <h3 className="font-display text-xl font-bold text-foreground">
                Gesso Executivo · {activeRoomData.nome}
              </h3>
            </div>
          </div>

          {activeRoomData.gesso.length === 0 ? (
            <p className="text-xs text-muted-foreground font-mono p-4 text-center">
              Sem especificações de gesso para este ambiente.
            </p>
          ) : (
            <div className="space-y-2">
              {activeRoomData.gesso.map((g) => (
                <div
                  key={g.id}
                  className="p-3.5 rounded-2xl border border-border/40 bg-muted/20 space-y-1 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-foreground">{g.tipoForro}</h5>
                    <Badge
                      variant="outline"
                      className="border-emerald-500/30 text-emerald-500 font-mono text-[10px]"
                    >
                      {g.status}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-muted-foreground font-mono">
                    Cortineiro Iluminado: {g.cortineiroIluminado ? "Sim" : "Não"} · Tabica Sombra:{" "}
                    {g.tabicaSombra ? "Sim (1cm)" : "Não"} · Espessura: {g.espessura}
                  </p>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      )}
    </PageShell>
  );
}
