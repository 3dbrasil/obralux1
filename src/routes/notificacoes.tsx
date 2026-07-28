import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { GlassCard, PageShell } from "@/components/page-shell";
import { KpiCard } from "@/components/design-system/kpi-card";
import {
  notificationsStore,
  useNotifications,
  type NotificationItem,
  type NotificationCategory,
  type NotificationChannel,
  type NotificationRule,
} from "@/lib/notifications";
import {
  Bell,
  MessageSquare,
  Mail,
  Smartphone,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Plus,
  Trash2,
  RefreshCw,
  Send,
  Zap,
  Calendar,
  DollarSign,
  Truck,
  ShieldAlert,
  Filter,
  Check,
  Search,
  Settings,
  Sparkles,
  QrCode,
  Layers,
  ArrowUpRight,
  Play,
  X,
  FileText,
  BadgeAlert,
  AlertCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export const Route = createFileRoute("/notificacoes")({
  component: NotificacoesPage,
});

function NotificacoesPage() {
  // Sync state with store
  const { notifications, rules, channels, unreadCount } = useNotifications();

  // Tabs state
  const [activeTab, setActiveTab] = useState<"feed" | "regras" | "canais" | "testes">("feed");

  // Filters state
  const [selectedCategory, setSelectedCategory] = useState<NotificationCategory | "all">("all");
  const [selectedChannel, setSelectedChannel] = useState<NotificationChannel | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterUnreadOnly, setFilterUnreadOnly] = useState(false);

  // Modal / Form state for Rule Creation
  const [isRuleModalOpen, setIsRuleModalOpen] = useState(false);
  const [newRuleName, setNewRuleName] = useState("");
  const [newRuleCategory, setNewRuleCategory] = useState<NotificationCategory>("atrasos");
  const [newRuleCondition, setNewRuleCondition] = useState("");
  const [newRuleChannels, setNewRuleChannels] = useState<NotificationChannel[]>([
    "whatsapp",
    "push",
  ]);
  const [newRuleRecipients, setNewRuleRecipients] = useState(
    "Mestre de Obra, Engenheiro Responsável",
  );
  const [newRuleTemplate, setNewRuleTemplate] = useState(
    "⚠️ *Alerta Obralux*: O item {codigo} do fornecedor {fornecedor} está com {dias_atraso} dias de atraso.",
  );

  // Manual WhatsApp Test State
  const [waPhone, setWaPhone] = useState("+55 (11) 99876-5432");
  const [waMessage, setWaMessage] = useState(
    "Olá! Esta é uma mensagem de teste enviada pela Central de Notificações do Obralux SaaS. 🏗️✨",
  );
  const [waSending, setWaSending] = useState(false);

  // Instant Trigger Test State
  const [testCategory, setTestCategory] = useState<NotificationCategory>("atrasos");
  const [testSupplier, setTestSupplier] = useState("Portobello Shop");
  const [testAmount, setTestAmount] = useState("R$ 18.500,00");
  const [testDelayDays, setTestDelayDays] = useState("3");

  // Filtered Notifications
  const filteredNotifications = notifications.filter((item) => {
    if (selectedCategory !== "all" && item.category !== selectedCategory) return false;
    if (selectedChannel !== "all" && !item.channels.includes(selectedChannel)) return false;
    if (filterUnreadOnly && item.status !== "unread") return false;
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchMsg = item.message.toLowerCase().includes(q);
      const matchSupplier = item.metadata?.supplier?.toLowerCase().includes(q);
      return matchTitle || matchMsg || matchSupplier;
    }
    return true;
  });

  const categoryLabels: Record<
    NotificationCategory,
    { label: string; icon: React.ComponentType<{ className?: string }>; color: string }
  > = {
    agenda: {
      label: "Agenda",
      icon: Calendar,
      color: "text-blue-500 bg-blue-500/10 border-blue-500/30",
    },
    vencimentos: {
      label: "Vencimentos",
      icon: DollarSign,
      color: "text-amber-500 bg-amber-500/10 border-amber-500/30",
    },
    entregas: {
      label: "Entregas",
      icon: Truck,
      color: "text-purple-500 bg-purple-500/10 border-purple-500/30",
    },
    pagamentos: {
      label: "Pagamentos",
      icon: CheckCircle2,
      color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/30",
    },
    garantias: {
      label: "Garantias",
      icon: ShieldAlert,
      color: "text-cyan-500 bg-cyan-500/10 border-cyan-500/30",
    },
    atrasos: {
      label: "Atrasos",
      icon: AlertTriangle,
      color: "text-rose-500 bg-rose-500/10 border-rose-500/30",
    },
  };

  const channelBadges: Record<
    NotificationChannel,
    { label: string; icon: React.ComponentType<{ className?: string }>; badgeClass: string }
  > = {
    push: {
      label: "Push",
      icon: Bell,
      badgeClass: "bg-amber-500/15 text-amber-500 border-amber-500/30",
    },
    email: {
      label: "Email",
      icon: Mail,
      badgeClass: "bg-blue-500/15 text-blue-500 border-blue-500/30",
    },
    whatsapp: {
      label: "WhatsApp",
      icon: MessageSquare,
      badgeClass: "bg-emerald-500/15 text-emerald-500 border-emerald-500/30",
    },
  };

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRuleName || !newRuleCondition) {
      toast.error("Preencha o nome e a condição da regra!");
      return;
    }

    notificationsStore.addRule({
      name: newRuleName,
      category: newRuleCategory,
      condition: newRuleCondition,
      channels: newRuleChannels,
      recipients: newRuleRecipients.split(",").map((s) => s.trim()),
      template: newRuleTemplate,
      active: true,
    });

    toast.success("Nova Regra Automática criada com sucesso!");
    setIsRuleModalOpen(false);
    setNewRuleName("");
    setNewRuleCondition("");
  };

  const handleSendWaTest = () => {
    setWaSending(true);
    setTimeout(() => {
      setWaSending(false);
      toast.success(`Mensagem enviada com sucesso via WhatsApp Bot para ${waPhone}!`);
      notificationsStore.addNotification({
        title: "Disparo WhatsApp Realizado",
        message: `Mensagem enviada para ${waPhone}: "${waMessage.slice(0, 50)}..."`,
        category: "agenda",
        channels: ["whatsapp"],
        priority: "low",
        metadata: {
          recipient: waPhone,
        },
      });
    }, 1200);
  };

  const handleTriggerInstantTest = () => {
    const titles: Record<NotificationCategory, string> = {
      atrasos: `Atraso Confirmado: ${testSupplier}`,
      vencimentos: `Vencimento de Fatura: ${testSupplier}`,
      entregas: `Recepção de Carga: ${testSupplier}`,
      pagamentos: `Pagamento Liberado: ${testSupplier}`,
      garantias: `Aviso de Garantia: ${testSupplier}`,
      agenda: `Compromisso Agendado: ${testSupplier}`,
    };

    notificationsStore.addNotification({
      title: titles[testCategory],
      message: `Notificação gerada pelo Disparador Instantâneo para o fornecedor ${testSupplier}. Valor: ${testAmount}. Dias de Atraso: ${testDelayDays}.`,
      category: testCategory,
      channels: ["whatsapp", "push", "email"],
      priority: testCategory === "atrasos" ? "urgent" : "medium",
      metadata: {
        supplier: testSupplier,
        amount: testAmount,
        delayDays: Number(testDelayDays),
        recipient: "Engenheiro & Mestre de Obra",
      },
    });

    toast.success("Evento disparado! Notificação gerada via Push, WhatsApp e E-mail.");
  };

  return (
    <PageShell
      title="Central de Notificações & Automações"
      description="Sistema inteligente de disparos via Push, Email e WhatsApp para Agenda, Vencimentos, Entregas, Pagamentos, Garantias e Atrasos."
      actions={
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsRuleModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-semibold text-black shadow-md hover:bg-amber-400 transition-all cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Nova Regra Automática
          </button>
          <button
            onClick={() => setActiveTab("testes")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-muted/40 px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-muted transition-all cursor-pointer"
          >
            <Zap className="h-4 w-4 text-amber-500" />
            Disparador Manual
          </button>
        </div>
      }
    >
      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <KpiCard
          label="Não Lidas"
          value={unreadCount.toString()}
          sub="Aguardando visualização"
          isPositive={true}
          delta="+3 hoje"
          icon={Bell}
          tone="amber"
        />
        <KpiCard
          label="Regras Automáticas"
          value={rules.filter((r) => r.active).length.toString() + " / " + rules.length.toString()}
          sub="Gatilhos monitorando a obra"
          isPositive={true}
          delta="6 ativas"
          icon={Zap}
          tone="emerald"
        />
        <KpiCard
          label="Disparos no Mês"
          value="142"
          sub="99.4% de taxa de entrega"
          isPositive={true}
          delta="+24% vs mês anterior"
          icon={Send}
          tone="gold"
        />
        <KpiCard
          label="Canais Conectados"
          value="3 / 3"
          sub="WhatsApp, Push & Email API"
          isPositive={true}
          delta="Webhook OK"
          icon={Smartphone}
          tone="emerald"
        />
      </div>

      {/* Primary Navigation Tabs */}
      <div className="flex items-center justify-between border-b border-border/60 pb-3 mb-6 overflow-x-auto gap-4">
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setActiveTab("feed")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "feed"
                ? "bg-amber-500 text-black shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
            }`}
          >
            <Bell className="h-3.5 w-3.5" />
            Central de Disparos
            {unreadCount > 0 && (
              <span className="ml-1 rounded-full bg-black/20 px-1.5 py-0.2 text-[10px] font-bold">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("regras")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "regras"
                ? "bg-amber-500 text-black shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            Regras Automáticas ({rules.length})
          </button>

          <button
            onClick={() => setActiveTab("canais")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "canais"
                ? "bg-amber-500 text-black shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
            Canais & Integrações
          </button>

          <button
            onClick={() => setActiveTab("testes")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "testes"
                ? "bg-amber-500 text-black shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
            }`}
          >
            <Play className="h-3.5 w-3.5" />
            Simulador de Disparos
          </button>
        </div>

        {activeTab === "feed" && unreadCount > 0 && (
          <button
            onClick={() => {
              notificationsStore.markAllAsRead();
              toast.success("Todas as notificações foram marcadas como lidas!");
            }}
            className="text-xs font-semibold text-amber-500 hover:underline cursor-pointer shrink-0"
          >
            Marcar todas como lidas
          </button>
        )}
      </div>

      {/* TAB 1: CENTRAL DE DISPAROS (FEED) */}
      {activeTab === "feed" && (
        <div className="space-y-4">
          {/* Filtering Controls */}
          <GlassCard className="p-4 space-y-3">
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              {/* Search input */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Buscar notificação por título, fornecedor, código..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-border/60 bg-muted/20 pl-9 pr-4 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-hidden focus:ring-1 focus:ring-amber-500"
                />
              </div>

              {/* Channel filter */}
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs text-muted-foreground font-medium">Canal:</span>
                <div className="flex items-center gap-1 bg-muted/30 p-1 rounded-xl border border-border/50">
                  <button
                    onClick={() => setSelectedChannel("all")}
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all cursor-pointer ${
                      selectedChannel === "all"
                        ? "bg-amber-500 text-black"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Todos
                  </button>
                  <button
                    onClick={() => setSelectedChannel("whatsapp")}
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                      selectedChannel === "whatsapp"
                        ? "bg-emerald-500 text-black"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <MessageSquare className="h-3 w-3" /> WhatsApp
                  </button>
                  <button
                    onClick={() => setSelectedChannel("push")}
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                      selectedChannel === "push"
                        ? "bg-amber-500 text-black"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Bell className="h-3 w-3" /> Push
                  </button>
                  <button
                    onClick={() => setSelectedChannel("email")}
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                      selectedChannel === "email"
                        ? "bg-blue-500 text-white"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Mail className="h-3 w-3" /> Email
                  </button>
                </div>
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pt-1 pb-1">
              <span className="text-xs text-muted-foreground font-medium mr-1 shrink-0">
                Categorias:
              </span>
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-3 py-1 text-xs font-semibold rounded-lg border transition-all shrink-0 cursor-pointer ${
                  selectedCategory === "all"
                    ? "bg-foreground text-background border-foreground"
                    : "border-border/60 bg-muted/20 text-muted-foreground hover:text-foreground"
                }`}
              >
                Todas ({notifications.length})
              </button>
              {(Object.keys(categoryLabels) as NotificationCategory[]).map((catKey) => {
                const config = categoryLabels[catKey];
                const Icon = config.icon;
                const count = notifications.filter((n) => n.category === catKey).length;
                const active = selectedCategory === catKey;
                return (
                  <button
                    key={catKey}
                    onClick={() => setSelectedCategory(catKey)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-lg border transition-all shrink-0 cursor-pointer ${
                      active
                        ? "bg-amber-500/20 text-amber-500 border-amber-500/50"
                        : "border-border/60 bg-muted/20 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {config.label}
                    <span className="text-[10px] opacity-70">({count})</span>
                  </button>
                );
              })}

              <div className="ml-auto pl-2 shrink-0">
                <button
                  onClick={() => setFilterUnreadOnly(!filterUnreadOnly)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                    filterUnreadOnly
                      ? "bg-amber-500 text-black border-amber-500"
                      : "border-border/60 bg-muted/20 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Filter className="h-3 w-3" /> Apenas Não Lidas
                </button>
              </div>
            </div>
          </GlassCard>

          {/* Feed List */}
          {filteredNotifications.length === 0 ? (
            <GlassCard className="p-12 text-center space-y-3">
              <div className="h-12 w-12 rounded-2xl bg-muted/40 border border-border/60 grid place-items-center mx-auto text-muted-foreground">
                <Bell className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-bold text-foreground">Nenhuma notificação encontrada</h3>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                Tente ajustar os filtros acima ou utilize o simulador de disparos para testar o
                envio de alertas.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSelectedChannel("all");
                  setSearchQuery("");
                  setFilterUnreadOnly(false);
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-amber-500 hover:underline pt-2 cursor-pointer"
              >
                Limpar todos os filtros
              </button>
            </GlassCard>
          ) : (
            <div className="space-y-3">
              {filteredNotifications.map((notif) => {
                const catInfo = categoryLabels[notif.category];
                const CatIcon = catInfo.icon;
                const isUnread = notif.status === "unread";

                return (
                  <GlassCard
                    key={notif.id}
                    className={`p-4 transition-all duration-200 border-l-4 ${
                      isUnread
                        ? "border-l-amber-500 bg-amber-500/5 shadow-xs"
                        : "border-l-transparent bg-muted/10 opacity-85 hover:opacity-100"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        {/* Category Icon */}
                        <div
                          className={`h-9 w-9 rounded-xl border grid place-items-center shrink-0 mt-0.5 ${catInfo.color}`}
                        >
                          <CatIcon className="h-4 w-4" />
                        </div>

                        <div className="space-y-1.5 min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold text-foreground tracking-tight">
                              {notif.title}
                            </span>
                            {isUnread && (
                              <Badge
                                variant="secondary"
                                className="bg-amber-500/20 text-amber-500 text-[9px] px-1.5 py-0 h-4"
                              >
                                Novo
                              </Badge>
                            )}
                            <Badge
                              variant="outline"
                              className={`text-[10px] uppercase font-semibold ${catInfo.color}`}
                            >
                              {catInfo.label}
                            </Badge>
                          </div>

                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {notif.message}
                          </p>

                          {/* Metadata row */}
                          {notif.metadata && (
                            <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-muted-foreground">
                              {notif.metadata.supplier && (
                                <span className="flex items-center gap-1 font-medium text-foreground/90">
                                  <Truck className="h-3 w-3 text-amber-500" />
                                  {notif.metadata.supplier}
                                </span>
                              )}
                              {notif.metadata.recipient && (
                                <span>
                                  Destino:{" "}
                                  <strong className="text-foreground/80">
                                    {notif.metadata.recipient}
                                  </strong>
                                </span>
                              )}
                              {notif.metadata.amount && (
                                <span className="text-emerald-500 font-semibold">
                                  {notif.metadata.amount}
                                </span>
                              )}
                              {notif.metadata.delayDays && (
                                <span className="text-rose-500 font-semibold flex items-center gap-0.5">
                                  <AlertTriangle className="h-3 w-3" /> +{notif.metadata.delayDays}{" "}
                                  dias de atraso
                                </span>
                              )}
                            </div>
                          )}

                          {/* Channels badges */}
                          <div className="flex items-center gap-1.5 pt-1">
                            <span className="text-[10px] text-muted-foreground/70">
                              Disparado via:
                            </span>
                            {notif.channels.map((ch) => {
                              const chInfo = channelBadges[ch];
                              const ChIcon = chInfo.icon;
                              return (
                                <span
                                  key={ch}
                                  className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${chInfo.badgeClass}`}
                                >
                                  <ChIcon className="h-2.5 w-2.5" />
                                  {chInfo.label}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Right controls */}
                      <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start w-full sm:w-auto gap-2 border-t sm:border-t-0 border-border/40 pt-2 sm:pt-0 shrink-0">
                        <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {new Date(notif.createdAt).toLocaleTimeString("pt-BR", {
                            hour: "2-digit",
                            minute: "2-digit",
                            timeZone: "America/Sao_Paulo",
                          })}
                        </span>

                        <div className="flex items-center gap-1">
                          {isUnread && (
                            <button
                              onClick={() => {
                                notificationsStore.markAsRead(notif.id);
                                toast.success("Notificação marcada como lida.");
                              }}
                              className="p-1.5 rounded-lg border border-border/60 hover:bg-muted text-muted-foreground hover:text-foreground text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                              title="Marcar como lida"
                            >
                              <Check className="h-3.5 w-3.5 text-emerald-500" />
                              Lida
                            </button>
                          )}
                          <button
                            onClick={() => {
                              notificationsStore.deleteNotification(notif.id);
                              toast.info("Notificação removida do histórico.");
                            }}
                            className="p-1.5 rounded-lg border border-border/60 hover:bg-rose-500/10 hover:text-rose-500 text-muted-foreground transition-colors cursor-pointer"
                            title="Excluir notificação"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: REGRAS AUTOMÁTICAS (AUTOMATION ENGINE) */}
      {activeTab === "regras" && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent p-4 rounded-2xl border border-amber-500/30">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Zap className="h-4 w-4 text-amber-500" />
                Motor de Automação de Notificações
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Configure regras automáticas baseadas em eventos de canteiro. Disparos instantâneos
                sem intervenção manual.
              </p>
            </div>
            <button
              onClick={() => setIsRuleModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-black hover:bg-amber-400 transition-all cursor-pointer shrink-0"
            >
              <Plus className="h-4 w-4" /> Criar Regra
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rules.map((rule) => {
              const catInfo = categoryLabels[rule.category];
              const CatIcon = catInfo.icon;

              return (
                <GlassCard
                  key={rule.id}
                  className="p-5 space-y-4 relative flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className={`p-2 rounded-xl border ${catInfo.color}`}>
                          <CatIcon className="h-4 w-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-foreground tracking-tight">
                            {rule.name}
                          </h4>
                          <span className="text-[10px] text-muted-foreground uppercase font-medium">
                            {catInfo.label}
                          </span>
                        </div>
                      </div>

                      {/* Active Toggle Switch */}
                      <button
                        onClick={() => {
                          notificationsStore.toggleRule(rule.id);
                          toast.info(
                            `Regra "${rule.name}" ${rule.active ? "desativada" : "ativada"}.`,
                          );
                        }}
                        className={`px-3 py-1 text-[10px] font-bold rounded-full transition-all cursor-pointer ${
                          rule.active
                            ? "bg-emerald-500/20 text-emerald-500 border border-emerald-500/40"
                            : "bg-muted text-muted-foreground border border-border/60"
                        }`}
                      >
                        {rule.active ? "● Ativa" : "○ Inativa"}
                      </button>
                    </div>

                    {/* Condition Box */}
                    <div className="rounded-xl border border-border/50 bg-muted/30 p-2.5 space-y-1">
                      <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider block">
                        Gatilho / Condição:
                      </span>
                      <p className="text-xs font-mono font-medium text-amber-500">
                        {rule.condition}
                      </p>
                    </div>

                    {/* Channels & Recipients */}
                    <div className="space-y-1.5 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground text-[11px]">Canais:</span>
                        <div className="flex items-center gap-1">
                          {rule.channels.map((ch) => {
                            const chInfo = channelBadges[ch];
                            const ChIcon = chInfo.icon;
                            return (
                              <span
                                key={ch}
                                className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-md border ${chInfo.badgeClass}`}
                              >
                                <ChIcon className="h-2.5 w-2.5" />
                                {chInfo.label}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      <div className="text-[11px] text-muted-foreground truncate">
                        Destinatários:{" "}
                        <strong className="text-foreground/90">{rule.recipients.join(", ")}</strong>
                      </div>
                    </div>

                    {/* Template preview */}
                    <div className="rounded-xl border border-border/40 bg-background/50 p-2.5 text-[11px] italic text-muted-foreground leading-relaxed">
                      "{rule.template}"
                    </div>
                  </div>

                  {/* Footer & Actions */}
                  <div className="pt-3 border-t border-border/50 flex items-center justify-between">
                    <span className="text-[10px] text-muted-foreground">
                      Disparos: <strong>{rule.triggerCount}x</strong>{" "}
                      {rule.lastTriggered && `(${rule.lastTriggered})`}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          notificationsStore.triggerRuleSimulated(rule.id);
                          toast.success(`Gatilho de teste disparado para a regra "${rule.name}"!`);
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-500 hover:text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/30 cursor-pointer"
                      >
                        <Play className="h-3 w-3" />
                        Testar Agora
                      </button>

                      <button
                        onClick={() => {
                          notificationsStore.deleteRule(rule.id);
                          toast.info("Regra removida.");
                        }}
                        className="p-1 rounded-lg hover:bg-rose-500/10 hover:text-rose-500 text-muted-foreground transition-colors cursor-pointer"
                        title="Excluir regra"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: CANAIS & INTEGRAÇÕES (WHATSAPP, PUSH, EMAIL) */}
      {activeTab === "canais" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* WHATSAPP CARD */}
          <GlassCard className="p-5 space-y-4 flex flex-col justify-between border-t-4 border-t-emerald-500">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-500 border border-emerald-500/30">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">WhatsApp Bot API</h3>
                    <span className="text-[10px] text-emerald-500 font-semibold flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Conectado
                    </span>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className="bg-emerald-500/10 text-emerald-500 border-emerald-500/30 text-[10px]"
                >
                  Oficial
                </Badge>
              </div>

              <div className="rounded-xl border border-border/50 bg-muted/20 p-3 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Instância:</span>
                  <span className="font-semibold">{channels.whatsapp.instanceName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Número:</span>
                  <span className="font-mono text-emerald-500 font-bold">
                    {channels.whatsapp.connectedNumber}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Webhook Status:</span>
                  <span className="text-emerald-500 font-semibold">Ativo (200 OK)</span>
                </div>
              </div>

              {/* WhatsApp Quick Sender Tool */}
              <div className="space-y-2 pt-2 border-t border-border/40">
                <span className="text-xs font-bold text-foreground block">
                  Simular Disparo via WhatsApp:
                </span>
                <input
                  type="text"
                  placeholder="Número (+55 11 99999-8888)"
                  value={waPhone}
                  onChange={(e) => setWaPhone(e.target.value)}
                  className="w-full rounded-xl border border-border/60 bg-muted/20 px-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground"
                />
                <textarea
                  rows={3}
                  value={waMessage}
                  onChange={(e) => setWaMessage(e.target.value)}
                  className="w-full rounded-xl border border-border/60 bg-muted/20 p-3 text-xs text-foreground placeholder:text-muted-foreground focus:outline-hidden"
                />
                <button
                  onClick={handleSendWaTest}
                  disabled={waSending}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-black hover:bg-emerald-400 transition-all cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  {waSending ? "Enviando via Webhook..." : "Disparar WhatsApp"}
                </button>
              </div>
            </div>
          </GlassCard>

          {/* PUSH NOTIFICATIONS CARD */}
          <GlassCard className="p-5 space-y-4 flex flex-col justify-between border-t-4 border-t-amber-500">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-500 border border-amber-500/30">
                    <Bell className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">Push Notifications</h3>
                    <span className="text-[10px] text-amber-500 font-semibold">
                      Service Worker Active
                    </span>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className="bg-amber-500/10 text-amber-500 border-amber-500/30 text-[10px]"
                >
                  Browser Web Push
                </Badge>
              </div>

              <div className="rounded-xl border border-border/50 bg-muted/20 p-3 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Permissão do Navegador:</span>
                  <span className="font-bold text-amber-500 uppercase">
                    {channels.push.browserPermission}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Dispositivos Vinculados:</span>
                  <span className="font-semibold">{channels.push.deviceTokensCount} aparelhos</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">VAPID Key Status:</span>
                  <span className="text-emerald-500 font-semibold">Configurada</span>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-border/40">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Permite o envio de alertas em tempo real no desktop e dispositivos móveis mesmo
                  com o navegador em segundo plano.
                </p>
                <button
                  onClick={() => notificationsStore.requestPushPermission()}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-black hover:bg-amber-400 transition-all cursor-pointer"
                >
                  <Bell className="h-3.5 w-3.5" />
                  Solicitar Permissão de Push
                </button>
              </div>
            </div>
          </GlassCard>

          {/* EMAIL GATEWAY CARD */}
          <GlassCard className="p-5 space-y-4 flex flex-col justify-between border-t-4 border-t-blue-500">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2.5 rounded-xl bg-blue-500/15 text-blue-500 border border-blue-500/30">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">
                      Email Service (Resend/SMTP)
                    </h3>
                    <span className="text-[10px] text-blue-500 font-semibold">Domain Verified</span>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className="bg-blue-500/10 text-blue-500 border-blue-500/30 text-[10px]"
                >
                  HTML Pro
                </Badge>
              </div>

              <div className="rounded-xl border border-border/50 bg-muted/20 p-3 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Remetente:</span>
                  <span className="font-mono text-foreground font-semibold">
                    {channels.email.senderEmail}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">DKIM & SPF:</span>
                  <span className="text-emerald-500 font-semibold">Verificados (DKIM-OK)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Quota Diária:</span>
                  <span className="font-semibold">
                    {channels.email.dailyUsed} / {channels.email.dailyQuota} emails
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-border/40">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Envio automático de relatórios em PDF, relatórios de medição e alertas formais com
                  layout corporativo Obralux.
                </p>
                <button
                  onClick={() => {
                    toast.success("E-mail corporativo de teste enviado para a engenharia!");
                    notificationsStore.addNotification({
                      title: "E-mail Corporativo de Teste",
                      message: "Template HTML corporativo Obralux verificado e disparado.",
                      category: "vencimentos",
                      channels: ["email"],
                      priority: "medium",
                    });
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-500 transition-all cursor-pointer"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Enviar E-mail de Teste
                </button>
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      {/* TAB 4: SIMULADOR DE DISPAROS */}
      {activeTab === "testes" && (
        <GlassCard className="p-6 space-y-6 max-w-2xl mx-auto">
          <div className="space-y-2 border-b border-border/50 pb-4">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <Play className="h-4 w-4 text-amber-500" />
              Simulador de Eventos de Canteiro
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Gere alertas instantâneos de teste para verificar se as regras automáticas e os canais
              (Push, WhatsApp e E-mail) estão disparando corretamente.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-semibold text-foreground">Categoria do Evento:</label>
              <select
                value={testCategory}
                onChange={(e) => setTestCategory(e.target.value as NotificationCategory)}
                className="w-full rounded-xl border border-border/60 bg-muted/20 px-3 py-2 text-xs text-foreground focus:outline-hidden"
              >
                <option value="atrasos">🚨 Atraso em Obra / Insumos</option>
                <option value="vencimentos">💳 Vencimento de Boletos</option>
                <option value="entregas">🚚 Chegada de Material no Canteiro</option>
                <option value="pagamentos">✅ Aprovação de Medição</option>
                <option value="garantias">🛡️ Expiração de Garantia</option>
                <option value="agenda">📅 Evento / Vistoria de Agenda</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-foreground">Fornecedor / Contratada:</label>
              <input
                type="text"
                value={testSupplier}
                onChange={(e) => setTestSupplier(e.target.value)}
                className="w-full rounded-xl border border-border/60 bg-muted/20 px-3 py-2 text-xs text-foreground focus:outline-hidden"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-foreground">Valor Envolvido (R$):</label>
              <input
                type="text"
                value={testAmount}
                onChange={(e) => setTestAmount(e.target.value)}
                className="w-full rounded-xl border border-border/60 bg-muted/20 px-3 py-2 text-xs text-foreground focus:outline-hidden"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-foreground">Dias de Atraso / Prazo:</label>
              <input
                type="text"
                value={testDelayDays}
                onChange={(e) => setTestDelayDays(e.target.value)}
                className="w-full rounded-xl border border-border/60 bg-muted/20 px-3 py-2 text-xs text-foreground focus:outline-hidden"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={handleTriggerInstantTest}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 p-3 text-xs font-bold text-black hover:bg-amber-400 transition-all cursor-pointer shadow-lg"
            >
              <Zap className="h-4 w-4" />
              Disparar Evento em Tempo Real
            </button>
          </div>
        </GlassCard>
      )}

      {/* MODAL: CRIAR NOVA REGRA AUTOMÁTICA */}
      {isRuleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg rounded-2xl border border-border bg-background p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-amber-500/20 text-amber-500">
                  <Zap className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-foreground">Criar Nova Regra Automática</h3>
              </div>
              <button
                onClick={() => setIsRuleModalOpen(false)}
                className="p-1 rounded-lg hover:bg-muted text-muted-foreground cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateRule} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-semibold text-foreground">Nome da Regra:</label>
                <input
                  type="text"
                  placeholder="Ex: Alerta de Atraso de Mármore"
                  value={newRuleName}
                  onChange={(e) => setNewRuleName(e.target.value)}
                  className="w-full rounded-xl border border-border/60 bg-muted/20 px-3 py-2 text-xs text-foreground focus:outline-hidden"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="font-semibold text-foreground">Categoria do Trigger:</label>
                  <select
                    value={newRuleCategory}
                    onChange={(e) => setNewRuleCategory(e.target.value as NotificationCategory)}
                    className="w-full rounded-xl border border-border/60 bg-muted/20 px-3 py-2 text-xs text-foreground focus:outline-hidden"
                  >
                    <option value="atrasos">Atrasos em Canteiro</option>
                    <option value="vencimentos">Vencimentos de Boletos</option>
                    <option value="entregas">Entregas de Material</option>
                    <option value="pagamentos">Pagamentos / Medições</option>
                    <option value="garantias">Garantias</option>
                    <option value="agenda">Agenda / Reuniões</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-foreground">Condição / Gatilho:</label>
                  <input
                    type="text"
                    placeholder="Ex: Atraso > 2 dias"
                    value={newRuleCondition}
                    onChange={(e) => setNewRuleCondition(e.target.value)}
                    className="w-full rounded-xl border border-border/60 bg-muted/20 px-3 py-2 text-xs text-foreground focus:outline-hidden"
                    required
                  />
                </div>
              </div>

              {/* Channels checkboxes */}
              <div className="space-y-1.5">
                <label className="font-semibold text-foreground">Canais de Disparo:</label>
                <div className="flex items-center gap-4 pt-1">
                  {(["whatsapp", "push", "email"] as NotificationChannel[]).map((ch) => (
                    <label
                      key={ch}
                      className="inline-flex items-center gap-1.5 cursor-pointer font-medium"
                    >
                      <input
                        type="checkbox"
                        checked={newRuleChannels.includes(ch)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setNewRuleChannels([...newRuleChannels, ch]);
                          } else {
                            setNewRuleChannels(newRuleChannels.filter((c) => c !== ch));
                          }
                        }}
                        className="rounded border-border text-amber-500 focus:ring-amber-500"
                      />
                      <span className="capitalize">{ch}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-foreground">
                  Destinatários (separados por vírgula):
                </label>
                <input
                  type="text"
                  placeholder="Engenheiro, Financeiro, Mestre de Obra"
                  value={newRuleRecipients}
                  onChange={(e) => setNewRuleRecipients(e.target.value)}
                  className="w-full rounded-xl border border-border/60 bg-muted/20 px-3 py-2 text-xs text-foreground focus:outline-hidden"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-foreground">Template da Mensagem:</label>
                <textarea
                  rows={3}
                  value={newRuleTemplate}
                  onChange={(e) => setNewRuleTemplate(e.target.value)}
                  className="w-full rounded-xl border border-border/60 bg-muted/20 p-3 text-xs text-foreground focus:outline-hidden"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-border/60">
                <button
                  type="button"
                  onClick={() => setIsRuleModalOpen(false)}
                  className="rounded-xl border border-border px-4 py-2 text-xs font-semibold text-muted-foreground hover:bg-muted cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-black hover:bg-amber-400 cursor-pointer shadow-md"
                >
                  Salvar Regra Automática
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </PageShell>
  );
}
