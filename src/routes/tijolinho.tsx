import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { GlassCard, PageShell } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import {
  processTijolinhoQuery,
  TIJOLINHO_QUICK_PROMPTS,
  TijolinhoMessage,
  OBRALUX_PROJECT_CONTEXT,
} from "@/lib/tijolinho-ai";
import {
  Send,
  Sparkles,
  Bot,
  User,
  DollarSign,
  Wallet,
  Truck,
  Clock,
  Home,
  FileText,
  ShoppingCart,
  Trash2,
  AlertTriangle,
  TrendingUp,
  Volume2,
  VolumeX,
  Copy,
  Check,
  RefreshCw,
  Download,
  Building2,
  ArrowRight,
  ShieldAlert,
  PiggyBank,
  AlertCircle,
  BarChart3,
  Mic,
  MicOff,
} from "lucide-react";

export const Route = createFileRoute("/tijolinho")({
  head: () => ({
    meta: [
      { title: "Tijolinho IA · Assistente da Obra | Obralux SaaS" },
      {
        name: "description",
        content:
          "Assistente virtual de inteligência artificial especializado em gestão de obras, finanças, compras, fornecedores e análise preditiva de riscos.",
      },
    ],
  }),
  component: TijolinhoPage,
});

function TijolinhoPage() {
  const [messages, setMessages] = useState<TijolinhoMessage[]>([
    {
      id: "init-1",
      sender: "tijolinho",
      timestamp: new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "America/Sao_Paulo",
      }),
      type: "text",
      text: `🧱 **Olá! Eu sou o Tijolinho**, seu Mestre de Obras & Engenheiro Virtual no **Residencial Alphaville**.\n\nEstou conectado a todos os 10 Módulos de Engenharia, ERP Financeiro, Fornecedores e Diário de Obra.\n\nComo posso ajudar na sua obra agora? Clique em um dos atalhos rápidos ou digite sua pergunta!`,
    },
  ]);

  const [inputQuery, setInputQuery] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);

  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputQuery;
    if (!text.trim() || isTyping) return;

    const userMsg: TijolinhoMessage = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: text,
      timestamp: new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "America/Sao_Paulo",
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputQuery("");
    setIsTyping(true);

    try {
      const response = await processTijolinhoQuery(text);
      setMessages((prev) => [...prev, response]);
    } catch (err) {
      console.error(err);
      toast.error("Erro ao comunicar com o Tijolinho. Tente novamente.");
    } finally {
      setIsTyping(false);
    }
  };

  const handleSpeak = (msgId: string, text: string) => {
    if (!("speechSynthesis" in window)) {
      toast.error("Síntese de voz não suportada neste navegador.");
      return;
    }

    if (speakingMsgId === msgId) {
      window.speechSynthesis.cancel();
      setSpeakingMsgId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[*_#•]/g, "");
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = "pt-BR";
    utterance.rate = 1.05;

    utterance.onend = () => setSpeakingMsgId(null);
    utterance.onerror = () => setSpeakingMsgId(null);

    setSpeakingMsgId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopy = (msgId: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMsgId(msgId);
    toast.success("Resposta copiada para a área de transferência!");
    setTimeout(() => setCopiedMsgId(null), 2000);
  };

  const handleExportShoppingList = () => {
    toast.success("Lista de compras exportada com sucesso para o Módulo de Compras!", {
      description: "5 itens adicionados à fila de cotação prioritária.",
    });
  };

  const toggleRecording = () => {
    if (!isRecording) {
      setIsRecording(true);
      toast.info("Ouvindo... Fale sua pergunta para o Tijolinho.");
      setTimeout(() => {
        setIsRecording(false);
        setInputQuery("Quanto falta para concluir a obra?");
        toast.success("Áudio transcrito com sucesso!");
      }, 3000);
    } else {
      setIsRecording(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: "init-reset",
        sender: "tijolinho",
        timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
        type: "text",
        text: `🧱 Conversa reiniciada. Como posso te ajudar com o **Residencial Alphaville**?`,
      },
    ]);
    toast.info("Histórico da conversa limpo.");
  };

  return (
    <PageShell
      title="Tijolinho IA · Assistente Virtual"
      description="Interface ChatGPT integrada para gestão financeira, prazos, fornecedores, compras e análise de riscos da obra."
      badgeText="IA 2.0 Ativa"
      action={
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={clearChat}
            className="rounded-xl border-border/60 hover:bg-muted/50 text-xs gap-1.5"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Limpar Chat
          </Button>
          <Button
            size="sm"
            onClick={() => handleSendMessage("Gerar relatório completo da obra")}
            className="rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-semibold text-xs gap-1.5 shadow-sm"
          >
            <Download className="h-3.5 w-3.5" />
            Relatório Executivo
          </Button>
        </div>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-[calc(100vh-12rem)]">
        {/* Left / Top Quick Prompts Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <GlassCard className="p-4 space-y-3 border-amber-500/20 bg-amber-500/5">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-xl shadow-md shrink-0">
                🧱
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-bold text-foreground">Tijolinho</h3>
                  <Badge
                    variant="secondary"
                    className="text-[9px] bg-amber-500/20 text-amber-500 border-amber-500/30 px-1.5 py-0"
                  >
                    SaaS IA
                  </Badge>
                </div>
                <p className="text-[11px] text-muted-foreground flex items-center gap-1 mt-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Conectado à Obra em Tempo Real
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-border/50 grid grid-cols-2 gap-2 text-center text-[10px]">
              <div className="p-2 rounded-lg bg-background/50 border border-border/40">
                <span className="text-muted-foreground block">Obra Ativa</span>
                <span className="font-bold text-foreground text-xs">Alphaville</span>
              </div>
              <div className="p-2 rounded-lg bg-background/50 border border-border/40">
                <span className="text-muted-foreground block">Progresso</span>
                <span className="font-bold text-amber-500 text-xs">68% Concluído</span>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                Perguntas Frequentes
              </span>
              <span className="text-[10px] text-muted-foreground">1-Clique</span>
            </div>

            <div className="space-y-1.5 max-h-[calc(100vh-28rem)] overflow-y-auto pr-1">
              {TIJOLINHO_QUICK_PROMPTS.map((qp) => (
                <button
                  key={qp.id}
                  onClick={() => handleSendMessage(qp.prompt)}
                  disabled={isTyping}
                  className="w-full text-left p-2.5 rounded-xl border border-border/40 bg-muted/20 hover:bg-amber-500/10 hover:border-amber-500/30 transition-all text-xs font-medium text-foreground flex items-center justify-between group cursor-pointer disabled:opacity-50"
                >
                  <span className="truncate pr-2">{qp.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Main ChatGPT Interface Container */}
        <div className="lg:col-span-3 flex flex-col rounded-2xl border border-border/60 bg-card/60 backdrop-blur-xl shadow-xl overflow-hidden">
          {/* Chat Header */}
          <div className="px-5 py-3.5 border-b border-border/50 bg-muted/30 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="h-7 w-7 rounded-lg bg-amber-500/20 border border-amber-500/30 grid place-items-center text-sm">
                🧱
              </div>
              <div>
                <h2 className="text-xs font-bold text-foreground tracking-tight">
                  Tijolinho · Assistant Engine
                </h2>
                <p className="text-[10px] text-muted-foreground">
                  Analisando ERP Financeiro, Módulos Específicos & Fornecedores
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge
                variant="outline"
                className="text-[10px] text-emerald-500 border-emerald-500/30 bg-emerald-500/10"
              >
                Visão Geral 100% Sincronizada
              </Badge>
            </div>
          </div>

          {/* Messages Stream */}
          <div
            ref={chatContainerRef}
            className="flex-1 p-4 md:p-6 space-y-4 overflow-y-auto min-h-[380px] max-h-[calc(100vh-22rem)]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${
                  msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                }`}
              >
                {/* Avatar */}
                <div
                  className={`h-8 w-8 rounded-xl shrink-0 flex items-center justify-center text-xs font-bold shadow-sm ${
                    msg.sender === "user"
                      ? "bg-amber-500 text-black"
                      : "bg-muted/80 text-foreground border border-border/60"
                  }`}
                >
                  {msg.sender === "user" ? <User className="h-4 w-4" /> : "🧱"}
                </div>

                {/* Message Bubble Body */}
                <div className="space-y-2 max-w-full">
                  <div
                    className={`rounded-2xl p-4 text-xs leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-amber-500 text-black font-medium rounded-tr-none shadow-sm"
                        : "bg-muted/40 border border-border/50 text-foreground rounded-tl-none shadow-xs"
                    }`}
                  >
                    <div className="whitespace-pre-wrap font-sans">{msg.text}</div>

                    {/* RICH CARD RENDERERS FOR SPECIFIC QUERY TYPES */}
                    {msg.sender === "tijolinho" && msg.type === "finance" && msg.data && (
                      <div className="mt-3.5 pt-3 border-t border-border/40 space-y-3">
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          <div className="p-2.5 rounded-xl bg-background/60 border border-border/40">
                            <span className="text-[10px] text-muted-foreground block">
                              Total Orçado
                            </span>
                            <span className="font-bold text-foreground">
                              R${" "}
                              {msg.data.totalOrcado.toLocaleString("pt-BR", {
                                minimumFractionDigits: 2,
                              })}
                            </span>
                          </div>
                          <div className="p-2.5 rounded-xl bg-background/60 border border-border/40">
                            <span className="text-[10px] text-muted-foreground block">
                              Executado / Gasto
                            </span>
                            <span className="font-bold text-amber-500">
                              R${" "}
                              {msg.data.totalGasto.toLocaleString("pt-BR", {
                                minimumFractionDigits: 2,
                              })}
                            </span>
                          </div>
                          {msg.data.saldoRestante && (
                            <div className="p-2.5 rounded-xl bg-background/60 border border-border/40 col-span-2 sm:col-span-1">
                              <span className="text-[10px] text-muted-foreground block">
                                Saldo Restante
                              </span>
                              <span className="font-bold text-emerald-500">
                                R${" "}
                                {msg.data.saldoRestante.toLocaleString("pt-BR", {
                                  minimumFractionDigits: 2,
                                })}
                              </span>
                            </div>
                          )}
                        </div>

                        {msg.data.categorias && (
                          <div className="space-y-2 pt-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                              Desdobramento por Categoria
                            </span>
                            {msg.data.categorias.map(
                              (
                                cat: { nome: string; gasto: number; orcado: number; pct: number },
                                idx: number,
                              ) => (
                                <div key={idx} className="space-y-1">
                                  <div className="flex justify-between text-[11px]">
                                    <span className="font-medium text-foreground">{cat.nome}</span>
                                    <span className="text-muted-foreground font-mono">
                                      R$ {cat.gasto.toLocaleString("pt-BR")} / R${" "}
                                      {cat.orcado.toLocaleString("pt-BR")} ({cat.pct}%)
                                    </span>
                                  </div>
                                  <Progress value={cat.pct} className="h-1.5 bg-muted" />
                                </div>
                              ),
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {msg.sender === "tijolinho" && msg.type === "suppliers" && msg.data && (
                      <div className="mt-3.5 pt-3 border-t border-border/40">
                        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-rose-500 flex items-center gap-1.5 text-xs">
                              <Truck className="h-4 w-4" />
                              {msg.data.nome}
                            </span>
                            <Badge className="bg-rose-500 text-white text-[10px]">
                              {msg.data.diasAtraso} dias de atraso
                            </Badge>
                          </div>
                          <p className="text-[11px] text-muted-foreground">
                            <strong className="text-foreground">Item:</strong> {msg.data.item}
                          </p>
                          <p className="text-[11px] text-muted-foreground">
                            <strong className="text-foreground">Causa:</strong> {msg.data.motivo}
                          </p>
                          <div className="flex items-center justify-between text-[10px] pt-1 text-muted-foreground border-t border-rose-500/20">
                            <span>
                              Nova Previsão:{" "}
                              <strong className="text-foreground">
                                {msg.data.previsaoEntrega}
                              </strong>
                            </span>
                            <span>
                              Contato:{" "}
                              <strong className="text-foreground">{msg.data.contato}</strong>
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {msg.sender === "tijolinho" && msg.type === "bills" && msg.data && (
                      <div className="mt-3.5 pt-3 border-t border-border/40 space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-bold">
                          <span>Total Vencimentos na Semana:</span>
                          <span className="text-amber-500">
                            R${" "}
                            {msg.data.totalVencimentosSemana.toLocaleString("pt-BR", {
                              minimumFractionDigits: 2,
                            })}
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          {msg.data.contas.map(
                            (c: {
                              id: string;
                              descricao: string;
                              fornecedor: string;
                              valor: number;
                              status: string;
                            }) => (
                              <div
                                key={c.id}
                                className="p-2.5 rounded-xl bg-background/50 border border-border/40 flex items-center justify-between gap-2"
                              >
                                <div className="min-w-0">
                                  <span className="font-semibold text-foreground block truncate">
                                    {c.descricao}
                                  </span>
                                  <span className="text-[10px] text-muted-foreground">
                                    {c.fornecedor}
                                  </span>
                                </div>
                                <div className="text-right shrink-0">
                                  <span className="font-bold text-foreground block">
                                    R${" "}
                                    {c.valor.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                                  </span>
                                  <Badge
                                    variant="secondary"
                                    className={`text-[9px] ${
                                      c.status.includes("Hoje")
                                        ? "bg-rose-500/20 text-rose-500 border-rose-500/30"
                                        : "bg-amber-500/20 text-amber-500 border-amber-500/30"
                                    }`}
                                  >
                                    {c.status}
                                  </Badge>
                                </div>
                              </div>
                            ),
                          )}
                        </div>
                      </div>
                    )}

                    {msg.sender === "tijolinho" && msg.type === "rooms" && msg.data && (
                      <div className="mt-3.5 pt-3 border-t border-border/40 space-y-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                          Gargalos por Ambientes
                        </span>
                        {msg.data.atrasados.map(
                          (
                            a: {
                              ambiente: string;
                              status: string;
                              progresso: number;
                              gargalo: string;
                            },
                            idx: number,
                          ) => (
                            <div
                              key={idx}
                              className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-1"
                            >
                              <div className="flex justify-between items-center text-xs font-bold text-amber-500">
                                <span>{a.ambiente}</span>
                                <span>{a.status}</span>
                              </div>
                              <Progress value={a.progresso} className="h-1.5 bg-amber-500/20" />
                              <p className="text-[10px] text-muted-foreground pt-1">
                                <strong>Gargalo:</strong> {a.gargalo}
                              </p>
                            </div>
                          ),
                        )}
                      </div>
                    )}

                    {msg.sender === "tijolinho" && msg.type === "shopping" && msg.data && (
                      <div className="mt-3.5 pt-3 border-t border-border/40 space-y-2.5">
                        <div className="space-y-1.5">
                          {msg.data.itens.map(
                            (it: {
                              id: string;
                              item: string;
                              quantidade: string;
                              fornecedor: string;
                              estimativa: number;
                              urgencia: string;
                            }) => (
                              <div
                                key={it.id}
                                className="p-2 rounded-lg bg-background/50 border border-border/40 flex items-center justify-between text-[11px]"
                              >
                                <div>
                                  <span className="font-semibold text-foreground block">
                                    {it.item}
                                  </span>
                                  <span className="text-[10px] text-muted-foreground">
                                    {it.quantidade} · {it.fornecedor}
                                  </span>
                                </div>
                                <div className="text-right">
                                  <span className="font-bold text-foreground block">
                                    R$ {it.estimativa.toLocaleString("pt-BR")}
                                  </span>
                                  <Badge className="text-[8px] px-1 py-0 bg-amber-500/20 text-amber-500">
                                    {it.urgencia}
                                  </Badge>
                                </div>
                              </div>
                            ),
                          )}
                        </div>
                        <Button
                          onClick={handleExportShoppingList}
                          size="sm"
                          className="w-full rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-semibold text-xs gap-1.5 mt-2"
                        >
                          <ShoppingCart className="h-3.5 w-3.5" />
                          Enviar Lista para Módulo de Compras (1-Clique)
                        </Button>
                      </div>
                    )}

                    {msg.sender === "tijolinho" && msg.type === "savings" && msg.data && (
                      <div className="mt-3.5 pt-3 border-t border-border/40 space-y-2">
                        <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between">
                          <span className="text-xs font-bold text-emerald-500 flex items-center gap-1.5">
                            <PiggyBank className="h-4 w-4" /> Potencial Total de Economia
                          </span>
                          <span className="text-sm font-extrabold text-emerald-500">
                            R${" "}
                            {msg.data.economiaTotal.toLocaleString("pt-BR", {
                              minimumFractionDigits: 2,
                            })}
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          {msg.data.sugestoes.map(
                            (
                              s: { titulo: string; economia: number; acao: string },
                              idx: number,
                            ) => (
                              <div
                                key={idx}
                                className="p-2.5 rounded-xl bg-background/50 border border-border/40 space-y-1"
                              >
                                <div className="flex justify-between text-xs font-bold text-foreground">
                                  <span>{s.titulo}</span>
                                  <span className="text-emerald-500">
                                    + R$ {s.economia.toLocaleString("pt-BR")}
                                  </span>
                                </div>
                                <p className="text-[10px] text-muted-foreground">{s.acao}</p>
                              </div>
                            ),
                          )}
                        </div>
                      </div>
                    )}

                    {msg.sender === "tijolinho" && msg.type === "risks" && msg.data && (
                      <div className="mt-3.5 pt-3 border-t border-border/40 space-y-2">
                        {msg.data.riscos.map(
                          (
                            r: {
                              nivel: string;
                              categoria: string;
                              descricao: string;
                              mitigacao: string;
                            },
                            idx: number,
                          ) => (
                            <div
                              key={idx}
                              className={`p-2.5 rounded-xl border space-y-1 ${
                                r.nivel === "Crítico"
                                  ? "bg-rose-500/10 border-rose-500/30"
                                  : r.nivel === "Médio"
                                    ? "bg-amber-500/10 border-amber-500/30"
                                    : "bg-emerald-500/10 border-emerald-500/30"
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-xs text-foreground flex items-center gap-1.5">
                                  <ShieldAlert className="h-3.5 w-3.5" />
                                  {r.categoria}
                                </span>
                                <Badge
                                  className={`text-[9px] ${r.nivel === "Crítico" ? "bg-rose-500 text-white" : "bg-amber-500 text-black"}`}
                                >
                                  Nível {r.nivel}
                                </Badge>
                              </div>
                              <p className="text-[11px] text-muted-foreground">{r.descricao}</p>
                              <p className="text-[10px] font-semibold text-foreground pt-0.5">
                                Mitigação:{" "}
                                <span className="font-normal text-muted-foreground">
                                  {r.mitigacao}
                                </span>
                              </p>
                            </div>
                          ),
                        )}
                      </div>
                    )}
                  </div>

                  {/* Bubble Actions Toolbar */}
                  {msg.sender === "tijolinho" && (
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground pl-1">
                      <span>{msg.timestamp}</span>
                      <span>•</span>
                      <button
                        onClick={() => handleSpeak(msg.id, msg.text)}
                        className="hover:text-foreground flex items-center gap-1 cursor-pointer"
                      >
                        {speakingMsgId === msg.id ? (
                          <>
                            <VolumeX className="h-3 w-3 text-amber-500" />
                            <span className="text-amber-500 font-semibold">Parar Voz</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3 w-3" />
                            <span>Ouvir</span>
                          </>
                        )}
                      </button>
                      <span>•</span>
                      <button
                        onClick={() => handleCopy(msg.id, msg.text)}
                        className="hover:text-foreground flex items-center gap-1 cursor-pointer"
                      >
                        {copiedMsgId === msg.id ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-500" />
                            <span className="text-emerald-500 font-semibold">Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copiar</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-3 max-w-md items-center">
                <div className="h-8 w-8 rounded-xl bg-muted/80 text-foreground border border-border/60 flex items-center justify-center text-xs">
                  🧱
                </div>
                <div className="p-3 rounded-2xl bg-muted/40 border border-border/50 text-xs text-muted-foreground flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500 animate-spin" />
                  <span>Tijolinho está analisando os dados da obra...</span>
                </div>
              </div>
            )}
          </div>

          {/* Chat Input Bar */}
          <div className="p-3 md:p-4 border-t border-border/50 bg-muted/20 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <button
                type="button"
                onClick={toggleRecording}
                className={`h-10 w-10 rounded-xl border flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                  isRecording
                    ? "bg-rose-500/20 border-rose-500 text-rose-500 animate-pulse"
                    : "border-border/60 hover:bg-muted/50 text-muted-foreground hover:text-foreground"
                }`}
                title="Comando por Voz"
              >
                {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </button>

              <Input
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder="Pergunte ao Tijolinho (ex: quanto gastei, qual fornecedor atrasou)..."
                disabled={isTyping}
                className="flex-1 rounded-xl bg-background/80 border-border/60 text-xs h-10 focus:ring-amber-500"
              />

              <Button
                type="submit"
                disabled={!inputQuery.trim() || isTyping}
                className="h-10 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-semibold text-xs gap-1.5 shrink-0 shadow-sm disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Enviar</span>
              </Button>
            </form>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
