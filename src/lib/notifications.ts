// Notification System Data Engine & Store for Obralux SaaS
import { useSyncExternalStore } from "react";
import { toast } from "sonner";

export type NotificationChannel = "push" | "email" | "whatsapp";

export type NotificationCategory =
  "agenda" | "vencimentos" | "entregas" | "pagamentos" | "garantias" | "atrasos";

export type NotificationStatus = "unread" | "read" | "archived";
export type NotificationPriority = "low" | "medium" | "high" | "urgent";

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category: NotificationCategory;
  channels: NotificationChannel[];
  createdAt: string;
  status: NotificationStatus;
  priority: NotificationPriority;
  metadata?: {
    recipient?: string;
    code?: string;
    amount?: string;
    date?: string;
    delayDays?: number;
    supplier?: string;
    link?: string;
  };
}

export interface NotificationRule {
  id: string;
  name: string;
  category: NotificationCategory;
  condition: string;
  channels: NotificationChannel[];
  recipients: string[];
  template: string;
  active: boolean;
  triggerCount: number;
  lastTriggered?: string;
}

export interface ChannelConfig {
  push: {
    enabled: boolean;
    browserPermission: "granted" | "denied" | "default";
    serviceWorkerActive: boolean;
    deviceTokensCount: number;
  };
  email: {
    enabled: boolean;
    provider: string;
    senderEmail: string;
    verifiedDomain: boolean;
    dailyQuota: number;
    dailyUsed: number;
  };
  whatsapp: {
    enabled: boolean;
    instanceName: string;
    connectedNumber: string;
    qrCodeConnected: boolean;
    webhookActive: boolean;
    status: "connected" | "disconnected" | "connecting";
  };
}

// Initial Notifications Data - using static ISO strings to avoid SSR hydration mismatches
const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    title: "Atraso Crítico na Entrega de Esquadrias",
    message:
      "A entrega das esquadrias da Fachada Sul (Alumínio Preto) está atrasada em 4 dias pela Vidraçaria TopGlaz.",
    category: "atrasos",
    channels: ["whatsapp", "push", "email"],
    createdAt: "2026-07-28T16:09:00.000Z",
    status: "unread",
    priority: "urgent",
    metadata: {
      supplier: "TopGlaz Esquadrias",
      delayDays: 4,
      recipient: "Eng. Carlos Eduardo & Mestre de Obra",
      code: "ESQ-204",
    },
  },
  {
    id: "notif-2",
    title: "Vencimento Próximo: Boleto Portobello",
    message: "Boleto R$ 42.800,00 referente à 2ª parcela dos porcelanatos vence em 2 dias (30/07).",
    category: "vencimentos",
    channels: ["push", "whatsapp"],
    createdAt: "2026-07-28T15:32:00.000Z",
    status: "unread",
    priority: "high",
    metadata: {
      amount: "R$ 42.800,00",
      date: "30/07/2026",
      recipient: "Financeiro Obralux",
      supplier: "Portobello Shop",
    },
  },
  {
    id: "notif-3",
    title: "Caminhão de Concreto no Canteiro",
    message:
      "Chegada do 3º caminhão betoneira (30m³ FCK 35MPa) para concretagem do deck da piscina.",
    category: "entregas",
    channels: ["push", "whatsapp"],
    createdAt: "2026-07-28T14:27:00.000Z",
    status: "unread",
    priority: "medium",
    metadata: {
      supplier: "Engemix Concreto",
      recipient: "Equipe Canteiro Alphaville",
      code: "CTR-889",
    },
  },
  {
    id: "notif-4",
    title: "Pagamento de Medição N° 04 Aprovado",
    message:
      "Medição de Marcenaria Suíte Master aprovada. Comprovante enviado por e-mail para a contratada.",
    category: "pagamentos",
    channels: ["email", "push"],
    createdAt: "2026-07-28T12:27:00.000Z",
    status: "read",
    priority: "medium",
    metadata: {
      amount: "R$ 68.500,00",
      recipient: "Marcenaria Artesanal",
      code: "MED-04",
    },
  },
  {
    id: "notif-5",
    title: "Garantia de Sistema Solar Expirando",
    message:
      "A garantia de 12 meses da instalação fotovoltaica (Inversor Fronius) expira em 28 dias.",
    category: "garantias",
    channels: ["email", "whatsapp"],
    createdAt: "2026-07-28T06:27:00.000Z",
    status: "read",
    priority: "low",
    metadata: {
      supplier: "Solis Energia",
      date: "25/08/2026",
      recipient: "Proprietário & Gestor",
    },
  },
  {
    id: "notif-6",
    title: "Agenda: Vistoria Técnica de Marmoraria",
    message:
      "Lembrete: Vistoria de assentamento do mármore Calacatta na ilha gourmet agendada para amanhã às 09:00.",
    category: "agenda",
    channels: ["whatsapp", "push"],
    createdAt: "2026-07-27T16:27:00.000Z",
    status: "read",
    priority: "medium",
    metadata: {
      date: "Amanhã, 09:00",
      recipient: "Arq. Sophia Martins",
      supplier: "Marmoraria Guimarães",
    },
  },
];

// Initial Rules
const INITIAL_RULES: NotificationRule[] = [
  {
    id: "rule-atrasos",
    name: "Alerta Imediato de Atraso de Insumos",
    category: "atrasos",
    condition: "Atraso > 2 dias na entrega planejada",
    channels: ["whatsapp", "push", "email"],
    recipients: ["Mestre de Obra", "Engenheiro Responsável", "Financeiro"],
    template:
      "🚨 *ATENÇÃO OBRALUX*: O fornecedor {fornecedor} está com atraso de {dias_atraso} dias no insumo {codigo}. Verifique o cronograma!",
    active: true,
    triggerCount: 14,
    lastTriggered: "Hoje, 11:42",
  },
  {
    id: "rule-vencimentos",
    name: "Aviso de Boletos e Contas a Pagar",
    category: "vencimentos",
    condition: "Vencimento <= 3 dias antes da data estipulada",
    channels: ["push", "whatsapp"],
    recipients: ["Financeiro", "Gestor de Obra"],
    template:
      "💳 *Obralux Financeiro*: Boleto no valor de {valor} ({fornecedor}) vence em {data}. Evite juros!",
    active: true,
    triggerCount: 28,
    lastTriggered: "Hoje, 09:00",
  },
  {
    id: "rule-entregas",
    name: "Aviso de Recepção no Canteiro",
    category: "entregas",
    condition: "Status alterado para 'Chegada em Canteiro'",
    channels: ["push", "whatsapp"],
    recipients: ["Equipe de Canteiro", "Engenheiro Responsável"],
    template:
      "🚚 *Entrega Confirmada*: Material {codigo} ({fornecedor}) acabou de dar entrada na obra.",
    active: true,
    triggerCount: 42,
    lastTriggered: "Hoje, 08:15",
  },
  {
    id: "rule-pagamentos",
    name: "Confirmação de Liberação de Medição",
    category: "pagamentos",
    condition: "Medição Aprovada > R$ 5.000,00",
    channels: ["email", "push"],
    recipients: ["Contratada / Empreiteiro", "Financeiro"],
    template:
      "✅ *Obralux Pagamentos*: A medição {codigo} no valor de {valor} foi autorizada e liberada para crédito.",
    active: true,
    triggerCount: 19,
    lastTriggered: "Ontem, 16:30",
  },
  {
    id: "rule-agenda",
    name: "Lembrete de Vistoria / Reunião de Obra",
    category: "agenda",
    condition: "Evento da Agenda scheduled for T-24 horas",
    channels: ["whatsapp", "push"],
    recipients: ["Arquiteto", "Cliente", "Engenheiro"],
    template:
      "📅 *Lembrete Obralux*: Reunião/Vistoria '{titulo}' agendada para {data}. Confirme sua presença.",
    active: true,
    triggerCount: 31,
    lastTriggered: "Ontem, 18:00",
  },
  {
    id: "rule-garantias",
    name: "Aviso do Término de Garantias",
    category: "garantias",
    condition: "Vencimento de Garantia <= 30 dias",
    channels: ["email", "whatsapp"],
    recipients: ["Proprietário", "Assistência Técnica"],
    template:
      "🛡️ *Obralux Garantias*: A garantia do item/equipamento {titulo} encerra em {data}. Agende revisão preditiva.",
    active: true,
    triggerCount: 8,
    lastTriggered: "24/07/2026",
  },
];

const INITIAL_CHANNELS: ChannelConfig = {
  push: {
    enabled: true,
    browserPermission: typeof Notification !== "undefined" ? Notification.permission : "granted",
    serviceWorkerActive: true,
    deviceTokensCount: 3,
  },
  email: {
    enabled: true,
    provider: "Resend / SMTP Obralux Pro",
    senderEmail: "notificacoes@obralux.com.br",
    verifiedDomain: true,
    dailyQuota: 5000,
    dailyUsed: 142,
  },
  whatsapp: {
    enabled: true,
    instanceName: "Obralux Bot Alphaville #1",
    connectedNumber: "+55 (11) 98765-4321",
    qrCodeConnected: true,
    webhookActive: true,
    status: "connected",
  },
};

export interface NotificationsState {
  notifications: NotificationItem[];
  rules: NotificationRule[];
  channels: ChannelConfig;
  unreadCount: number;
}

const SERVER_SNAPSHOT: NotificationsState = {
  notifications: INITIAL_NOTIFICATIONS,
  rules: INITIAL_RULES,
  channels: INITIAL_CHANNELS,
  unreadCount: INITIAL_NOTIFICATIONS.filter((n) => n.status === "unread").length,
};

type Listener = () => void;

class NotificationsStore {
  private notifications: NotificationItem[] = [];
  private rules: NotificationRule[] = [];
  private channels: ChannelConfig = INITIAL_CHANNELS;
  private listeners: Set<Listener> = new Set();
  private snapshot: NotificationsState = SERVER_SNAPSHOT;

  constructor() {
    if (typeof window !== "undefined") {
      this.load();
    } else {
      this.notifications = INITIAL_NOTIFICATIONS;
      this.rules = INITIAL_RULES;
      this.channels = INITIAL_CHANNELS;
    }
    this.updateSnapshot();
  }

  private updateSnapshot() {
    this.snapshot = {
      notifications: this.notifications,
      rules: this.rules,
      channels: this.channels,
      unreadCount: this.notifications.filter((n) => n.status === "unread").length,
    };
  }

  public getSnapshot = (): NotificationsState => {
    return this.snapshot;
  };

  public getServerSnapshot = (): NotificationsState => {
    return SERVER_SNAPSHOT;
  };

  private load() {
    try {
      const savedNotifs = localStorage.getItem("obralux_notifications_v2");
      const savedRules = localStorage.getItem("obralux_notification_rules_v2");
      const savedChannels = localStorage.getItem("obralux_notification_channels_v2");

      this.notifications = savedNotifs ? JSON.parse(savedNotifs) : INITIAL_NOTIFICATIONS;
      this.rules = savedRules ? JSON.parse(savedRules) : INITIAL_RULES;
      this.channels = savedChannels ? JSON.parse(savedChannels) : INITIAL_CHANNELS;
    } catch {
      this.notifications = INITIAL_NOTIFICATIONS;
      this.rules = INITIAL_RULES;
      this.channels = INITIAL_CHANNELS;
    }
    this.updateSnapshot();
  }

  private save() {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem("obralux_notifications_v2", JSON.stringify(this.notifications));
      localStorage.setItem("obralux_notification_rules_v2", JSON.stringify(this.rules));
      localStorage.setItem("obralux_notification_channels_v2", JSON.stringify(this.channels));
    } catch (e) {
      console.error("Failed to persist notification store", e);
    }
    this.updateSnapshot();
    this.notify();
  }

  public subscribe = (listener: Listener) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  private notify() {
    this.listeners.forEach((l) => l());
  }

  public getNotifications() {
    return this.notifications;
  }

  public getUnreadCount() {
    return this.notifications.filter((n) => n.status === "unread").length;
  }

  public getRules() {
    return this.rules;
  }

  public getChannels() {
    return this.channels;
  }

  public markAsRead(id: string) {
    this.notifications = this.notifications.map((n) =>
      n.id === id ? { ...n, status: "read" as NotificationStatus } : n,
    );
    this.save();
  }

  public markAllAsRead() {
    this.notifications = this.notifications.map((n) => ({
      ...n,
      status: "read" as NotificationStatus,
    }));
    this.save();
  }

  public clearAll() {
    this.notifications = [];
    this.save();
  }

  public deleteNotification(id: string) {
    this.notifications = this.notifications.filter((n) => n.id !== id);
    this.save();
  }

  public addNotification(item: Omit<NotificationItem, "id" | "createdAt" | "status">) {
    const newNotif: NotificationItem = {
      ...item,
      id: "notif-" + Date.now(),
      createdAt: new Date().toISOString(),
      status: "unread",
    };

    this.notifications = [newNotif, ...this.notifications];
    this.save();

    // Trigger toast in app UI
    const channelBadges = newNotif.channels.map((c) => c.toUpperCase()).join(" • ");
    toast(newNotif.title, {
      description: `${newNotif.message} [Canais: ${channelBadges}]`,
    });

    // Web Notification API if Push channel is used
    if (
      newNotif.channels.includes("push") &&
      typeof window !== "undefined" &&
      "Notification" in window &&
      Notification.permission === "granted"
    ) {
      try {
        new Notification(`Obralux: ${newNotif.title}`, {
          body: newNotif.message,
          icon: "/favicon.ico",
        });
      } catch (e) {
        console.log("Browser notification suppressed", e);
      }
    }

    return newNotif;
  }

  public toggleRule(id: string) {
    this.rules = this.rules.map((r) => (r.id === id ? { ...r, active: !r.active } : r));
    this.save();
  }

  public addRule(rule: Omit<NotificationRule, "id" | "triggerCount">) {
    const newRule: NotificationRule = {
      ...rule,
      id: "rule-" + Date.now(),
      triggerCount: 0,
    };
    this.rules = [newRule, ...this.rules];
    this.save();
    return newRule;
  }

  public deleteRule(id: string) {
    this.rules = this.rules.filter((r) => r.id !== id);
    this.save();
  }

  public updateRule(id: string, updated: Partial<NotificationRule>) {
    this.rules = this.rules.map((r) => (r.id === id ? { ...r, ...updated } : r));
    this.save();
  }

  public triggerRuleSimulated(ruleId: string, customMessage?: string) {
    const rule = this.rules.find((r) => r.id === ruleId);
    if (!rule) return;

    rule.triggerCount += 1;
    rule.lastTriggered = "Agora mesmo";

    const titleMap: Record<NotificationCategory, string> = {
      agenda: "Lembrete Automático de Agenda",
      vencimentos: "Alerta de Vencimento de Pagamento",
      entregas: "Notificação de Entrega de Insumos",
      pagamentos: "Aprovação de Medição e Pagamento",
      garantias: "Aviso de Vencimento de Garantia",
      atrasos: "Alerta Crítico de Atraso em Obra",
    };

    this.addNotification({
      title: `${titleMap[rule.category]} (${rule.name})`,
      message: customMessage || rule.template.replace(/\{.*?\}/g, "exemplo"),
      category: rule.category,
      channels: rule.channels,
      priority:
        rule.category === "atrasos" || rule.category === "vencimentos" ? "urgent" : "medium",
      metadata: {
        recipient: rule.recipients.join(", "),
        code: "AUTO-RULE",
      },
    });

    this.save();
  }

  public updateChannelConfig(updates: Partial<ChannelConfig>) {
    this.channels = { ...this.channels, ...updates };
    this.save();
  }

  public requestPushPermission() {
    if (typeof window !== "undefined" && "Notification" in window) {
      Notification.requestPermission().then((perm) => {
        this.channels.push.browserPermission = perm;
        if (perm === "granted") {
          toast.success("Permissão para Push Notifications concedida com sucesso!");
        } else {
          toast.error("Permissão de Notificação negada pelo navegador.");
        }
        this.save();
      });
    }
  }
}

export const notificationsStore = new NotificationsStore();

export function useNotifications() {
  return useSyncExternalStore(
    notificationsStore.subscribe,
    notificationsStore.getSnapshot,
    notificationsStore.getServerSnapshot,
  );
}
