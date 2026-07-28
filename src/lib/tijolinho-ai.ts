export interface TijolinhoDataCategory {
  nome: string;
  gasto: number;
  orcado: number;
  pct: number;
}

export interface TijolinhoDataConta {
  id: string;
  descricao: string;
  fornecedor: string;
  valor: number;
  status: string;
}

export interface TijolinhoDataAmbiente {
  ambiente: string;
  status: string;
  progresso: number;
  gargalo: string;
}

export interface TijolinhoDataShoppingItem {
  id: string;
  item: string;
  quantidade: string;
  fornecedor: string;
  estimativa: number;
  urgencia: string;
}

export interface TijolinhoDataSugestao {
  titulo: string;
  economia: number;
  acao: string;
}

export interface TijolinhoDataRisco {
  nivel: "Crítico" | "Médio" | "Baixo";
  categoria: string;
  descricao: string;
  mitigacao: string;
}

export interface TijolinhoDataPayload {
  totalOrcado?: number;
  totalGasto?: number;
  saldoRestante?: number;
  categorias?: TijolinhoDataCategory[];
  nome?: string;
  item?: string;
  diasAtraso?: number;
  motivo?: string;
  previsaoEntrega?: string;
  contato?: string;
  totalVencimentosSemana?: number;
  contas?: TijolinhoDataConta[];
  atrasados?: TijolinhoDataAmbiente[];
  itens?: TijolinhoDataShoppingItem[];
  economiaTotal?: number;
  sugestoes?: TijolinhoDataSugestao[];
  riscos?: TijolinhoDataRisco[];
}

export interface TijolinhoMessage {
  id: string;
  sender: "tijolinho" | "user";
  timestamp: string;
  text: string;
  type?: "text" | "finance" | "suppliers" | "bills" | "rooms" | "shopping" | "savings" | "risks";
  data?: TijolinhoDataPayload;
}

export interface TijolinhoQuickPrompt {
  id: string;
  label: string;
  prompt: string;
  category: "finance" | "schedule" | "suppliers" | "shopping" | "risk";
}

export const OBRALUX_PROJECT_CONTEXT = {
  nomeObra: "Residencial Alphaville - Casa 42",
  cliente: "Família M. Silva",
  progressoGeral: 68,
  orcamentoTotal: 1450000,
  valorGasto: 986000,
  saldoDisponivel: 464000,
  prazoDiasRestantes: 75,
  dataEntregaPrevista: "18/11/2026",
  m2Total: 480,
  custoPorM2: 3020.83,
};

export const TIJOLINHO_QUICK_PROMPTS: TijolinhoQuickPrompt[] = [
  {
    id: "qp-1",
    label: "💰 Quanto já foi gasto na obra?",
    prompt: "Quanto gastei até agora na obra?",
    category: "finance",
  },
  {
    id: "qp-2",
    label: "🚚 Qual fornecedor está atrasado?",
    prompt: "Qual fornecedor está com entrega atrasada?",
    category: "suppliers",
  },
  {
    id: "qp-3",
    label: "📅 Quais contas vencem esta semana?",
    prompt: "Quais contas vencem esta semana?",
    category: "finance",
  },
  {
    id: "qp-4",
    label: "🏠 Quais ambientes têm gargalos?",
    prompt: "Quais ambientes estão atrasados ou com problemas?",
    category: "schedule",
  },
  {
    id: "qp-5",
    label: "🛒 Gerar lista de compras urgente",
    prompt: "Quais itens precisam ser comprados esta semana?",
    category: "shopping",
  },
  {
    id: "qp-6",
    label: "💡 Onde posso economizar no projeto?",
    prompt: "Onde podemos economizar custos sem perder qualidade?",
    category: "risk",
  },
  {
    id: "qp-7",
    label: "⚠️ Análise Preditiva de Riscos",
    prompt: "Quais são os principais riscos da obra agora?",
    category: "risk",
  },
];

export async function processTijolinhoQuery(query: string): Promise<TijolinhoMessage> {
  // Simulate network delay for natural AI response rhythm
  await new Promise((resolve) => setTimeout(resolve, 600));

  const lower = query.toLowerCase();
  const timestamp = new Date().toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Sao_Paulo",
  });

  if (
    lower.includes("gastei") ||
    lower.includes("orçamento") ||
    lower.includes("financeiro") ||
    lower.includes("custo")
  ) {
    return {
      id: `msg-${Date.now()}`,
      sender: "tijolinho",
      timestamp,
      type: "finance",
      text: `📊 **Resumo Financeiro da Obra (Residencial Alphaville)**\n\nAté o momento, foi executado **68% do orçamento total** da obra. O fluxo de caixa está dentro da margem de contingência prevista de 5%.`,
      data: {
        totalOrcado: 1450000,
        totalGasto: 986000,
        saldoRestante: 464000,
        categorias: [
          { nome: "Fundação & Estrutura", gasto: 420000, orcado: 420000, pct: 100 },
          { nome: "Alvenaria & Coberta", gasto: 280000, orcado: 290000, pct: 96 },
          { nome: "Instalações & Elétrica", gasto: 1450000 * 0.12, orcado: 190000, pct: 91 },
          { nome: "Acabamentos & Revestimentos", gasto: 111600, orcado: 350000, pct: 31 },
          { nome: "Marcenaria & Iluminação", gasto: 0, orcado: 200000, pct: 0 },
        ],
      },
    };
  }

  if (
    lower.includes("fornecedor") ||
    lower.includes("atraso") ||
    lower.includes("entrega") ||
    lower.includes("atrasad")
  ) {
    return {
      id: `msg-${Date.now()}`,
      sender: "tijolinho",
      timestamp,
      type: "suppliers",
      text: `🚨 **Alerta de Insumos & Fornecedores**\n\nIdentifiquei **1 fornecedor com entrega em atraso crítico** que pode impactar o cronograma de revestimento da Suíte Master.`,
      data: {
        nome: "Porcelanatos & Cia Ltda",
        item: "Porcelanato Calacatta 120x120cm (180m²)",
        diasAtraso: 5,
        motivo: "Atraso no lote de fabricação na indústria em SC.",
        previsaoEntrega: "22/10/2026",
        contato: "Carlos Henrique (11) 98765-4321",
      },
    };
  }

  if (
    lower.includes("conta") ||
    lower.includes("vencem") ||
    lower.includes("vencimento") ||
    lower.includes("pagar")
  ) {
    return {
      id: `msg-${Date.now()}`,
      sender: "tijolinho",
      timestamp,
      type: "bills",
      text: `💳 **Contas e Vencimentos Próximos**\n\nExistem **3 faturas programadas para os próximos 7 dias**, totalizando R$ 38.450,00. Todos os boletos já estão validados com nota fiscal.`,
      data: {
        totalVencimentosSemana: 38450,
        contas: [
          {
            id: "bill-1",
            descricao: "Medição #3 - Equipe de Gesso e Drywall",
            fornecedor: "Gesso Arte Profissional",
            valor: 14500,
            status: "Vence Hoje",
          },
          {
            id: "bill-2",
            descricao: "2ª Parcela - Esquadrias de Alumínio",
            fornecedor: "Alumifaz Soluções",
            valor: 18900,
            status: "Vence em 3 dias",
          },
          {
            id: "bill-3",
            descricao: "Locação de Andaimes e Caçambas",
            fornecedor: "EcoCaçambas & Equipamentos",
            valor: 5050,
            status: "Vence em 5 dias",
          },
        ],
      },
    };
  }

  if (
    lower.includes("ambiente") ||
    lower.includes("atrasad") ||
    lower.includes("gargalo") ||
    lower.includes("quarto") ||
    lower.includes("sala")
  ) {
    return {
      id: `msg-${Date.now()}`,
      sender: "tijolinho",
      timestamp,
      type: "rooms",
      text: `🏠 **Status de Ambientes & Prazos por Cômodo**\n\nOs ambientes das áreas sociais e externas estão no ritmo esperado. Contudo, a **Suíte Master** e o **Gourmet** necessitam de atenção especial.`,
      data: {
        atrasados: [
          {
            ambiente: "Suíte Master",
            status: "Atraso de 4 dias",
            progresso: 52,
            gargalo: "Aguardando entrega do porcelanato 120x120cm para liberação da bancada.",
          },
          {
            ambiente: "Espaço Gourmet",
            status: "Atenção (Margem justa)",
            progresso: 64,
            gargalo: "Aprovação do detalhamento da churrasqueira a gás pelo cliente.",
          },
        ],
      },
    };
  }

  if (
    lower.includes("compra") ||
    lower.includes("comprar") ||
    lower.includes("lista") ||
    lower.includes("insumo") ||
    lower.includes("material")
  ) {
    return {
      id: `msg-${Date.now()}`,
      sender: "tijolinho",
      timestamp,
      type: "shopping",
      text: `🛒 **Fila Recomendada de Compras Prioritárias**\n\nCom base no diário de obra e na evolução das fases, recomendo abrir cotação para os seguintes materiais nas próximas 48h:`,
      data: {
        itens: [
          {
            id: "shop-1",
            item: "Tintas Suvinil FOSCO MÁXIMO BRANCO (18L)",
            quantidade: "12 Latas",
            fornecedor: "Tintas & Co",
            estimativa: 5400,
            urgencia: "Alta",
          },
          {
            id: "shop-2",
            item: "Kits de Iluminação LED Embutir 3000K",
            quantidade: "45 Peças",
            fornecedor: "LuzDesign",
            estimativa: 3800,
            urgencia: "Média",
          },
          {
            id: "shop-3",
            item: "Rodapés Poliestireno Santa Luzia 10cm",
            quantidade: "120 metros",
            fornecedor: "Pisos & Detalhes",
            estimativa: 4200,
            urgencia: "Alta",
          },
        ],
      },
    };
  }

  if (
    lower.includes("economiz") ||
    lower.includes("desconto") ||
    lower.includes("poup") ||
    lower.includes("custo")
  ) {
    return {
      id: `msg-${Date.now()}`,
      sender: "tijolinho",
      timestamp,
      type: "savings",
      text: `💡 **Sugestões de Otimização & Economia Financeira**\n\nAnalisamos histórico de preços de 12 fornecedores parceiros e encontramos **oportunidade de economizar até R$ 24.300,00** sem comprometer especificações de projeto.`,
      data: {
        economiaTotal: 24300,
        sugestoes: [
          {
            titulo: "Renegociação da Marcenaria em Lote Único",
            economia: 14500,
            acao: "Unificar contrato dos armários da cozinha e closet com o mesmo marceneiro de confiança.",
          },
          {
            titulo: "Substituição de Mármore por Quartzo Técnico no Gourmet",
            economia: 6800,
            acao: "O quartzo possui menor porosidade contra manchas e menor custo por metro linear.",
          },
          {
            titulo: "Compra antecipada de cabos elétricos no atacado",
            economia: 3000,
            acao: "Aproveitar lote promocional de fios de cobre 2.5mm e 4.0mm no distribuidor direto.",
          },
        ],
      },
    };
  }

  if (
    lower.includes("risco") ||
    lower.includes("preditiv") ||
    lower.includes("alerta") ||
    lower.includes("problema")
  ) {
    return {
      id: `msg-${Date.now()}`,
      sender: "tijolinho",
      timestamp,
      type: "risks",
      text: `⚠️ **Matriz de Análise Preditiva de Riscos**\n\nO motor da IA avaliou chuva, estoque e prazos de entregas dos fornecedores para os próximos 15 dias:`,
      data: {
        riscos: [
          {
            nivel: "Crítico",
            categoria: "Clima & Pintura Externa",
            descricao:
              "Previsão de 5 dias de chuva contínua na próxima semana na região de Alphaville.",
            mitigacao:
              "Adiantar impermeabilização e mover equipes para emassamento e pintura interna.",
          },
          {
            nivel: "Médio",
            categoria: "Prazo de Louças e Metais",
            descricao: "Prazo habitual da fábrica DECA para metais gold matte é de 25 dias úteis.",
            mitigacao:
              "Efetuar pedido do kit da Suíte Master ainda esta semana para evitar parada da marmoraria.",
          },
        ],
      },
    };
  }

  return {
    id: `msg-${Date.now()}`,
    sender: "tijolinho",
    timestamp,
    type: "text",
    text: `🧱 Compreendi sua pergunta sobre: **"${query}"**.\n\nCom base na análise do Residencial Alphaville, todos os registros do diário de obra, contratos de fornecedores e medições financeiras estão sincronizados.\n\nSe precisar de detalhes específicos sobre **orçamento, fornecedores em atraso, contas da semana, gargalos por cômodo ou relatorios**, basta me solicitar!`,
  };
}
