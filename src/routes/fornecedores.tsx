import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { GlassCard, PageShell } from "@/components/page-shell";
import { FormActionDialog, HistoryDialog } from "@/components/action-dialog";
import { KpiCard } from "@/components/design-system/kpi-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Star,
  Phone,
  Mail,
  Plus,
  Building2,
  Search,
  Truck,
  FileText,
  CheckCircle2,
} from "lucide-react";

export const Route = createFileRoute("/fornecedores")({
  head: () => ({
    meta: [
      { title: "Fornecedores · Obralux SaaS" },
      {
        name: "description",
        content: "Cadastro completo de fornecedores com avaliações, contratos e histórico.",
      },
      { property: "og:title", content: "Fornecedores · Obralux SaaS" },
      { property: "og:description", content: "Base de fornecedores premium." },
    ],
  }),
  component: Fornecedores,
});

const list = [
  {
    n: "Casa Show Materiais",
    esp: "Revestimentos Porcelanato",
    cnpj: "12.345.678/0001-90",
    tel: "(11) 3000-1000",
    mail: "vendas@casashow.com",
    nota: 4.8,
    pedidos: 32,
    historico: [
      { title: "Lote 1 Porcelanato 90x90", meta: "Recebido em 12/07/2026", detail: "R$ 18.420" },
      { title: "Argamassa ACIII 60 sacos", meta: "Recebido em 08/07/2026", detail: "R$ 2.180" },
    ],
  },
  {
    n: "Marcenaria Nobre",
    esp: "Marcenaria sob medida",
    cnpj: "22.111.333/0001-45",
    tel: "(11) 2222-3333",
    mail: "contato@marcenarianobre.com",
    nota: 4.9,
    pedidos: 9,
    historico: [
      { title: "Cozinha Gourmet Sob Medida", meta: "Aprovado em 10/07/2026", detail: "R$ 42.800" },
      { title: "Armários Suíte Master", meta: "Em cotação", detail: "R$ 68.900" },
    ],
  },
  {
    n: "Deca Deca Metais",
    esp: "Louças e metais sanitários",
    cnpj: "01.222.444/0001-11",
    tel: "(11) 4004-5555",
    mail: "corp@deca.com",
    nota: 4.9,
    pedidos: 12,
    historico: [
      {
        title: "Kit Metais Dourados Suíte Master",
        meta: "Entregue em 03/07/2026",
        detail: "R$ 9.450",
      },
    ],
  },
  {
    n: "Gesso & Cia",
    esp: "Gesso acartonado e forros",
    cnpj: "45.678.999/0001-22",
    tel: "(11) 9911-8877",
    mail: "orc@gessoecia.com",
    nota: 4.4,
    pedidos: 8,
    historico: [
      { title: "Execução de Forro de Gesso", meta: "Concluído em 20/06/2026", detail: "R$ 74.000" },
    ],
  },
  {
    n: "Lumini Iluminação",
    esp: "Iluminação técnica & automação",
    cnpj: "77.222.111/0001-63",
    tel: "(11) 3110-2020",
    mail: "contato@lumini.com",
    nota: 4.7,
    pedidos: 11,
    historico: [
      { title: "Perfis LED Slim e Fitas 24V", meta: "Recebido em 01/07/2026", detail: "R$ 5.680" },
    ],
  },
  {
    n: "Pintura Ideal",
    esp: "Pintura fina & massa corrida",
    cnpj: "12.909.878/0001-30",
    tel: "(11) 9500-4040",
    mail: "hi@pinturaideal.com",
    nota: 4.5,
    pedidos: 6,
    historico: [
      { title: "Pintura Fina Dormitórios", meta: "Início agendado", detail: "R$ 28.000" },
    ],
  },
];

function Fornecedores() {
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");

  const filteredList = list.filter(
    (item) =>
      item.n.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.esp.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.cnpj.includes(searchTerm),
  );

  return (
    <PageShell
      title="Diretório de Fornecedores"
      subtitle="Base centralizada de empreiteiros, fabricantes e distribuidores homologados para acabamentos de alto padrão."
      actions={
        <FormActionDialog
          trigger={
            <Button
              size="sm"
              className="rounded-xl h-9 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm gap-1.5 cursor-pointer"
            >
              <Plus className="h-4 w-4" /> Novo Fornecedor
            </Button>
          }
          title="Homologar Novo Fornecedor"
          description="Cadastre a empresa parceira com CNPJ, especialidade e dados de contato."
          submitLabel="Cadastrar Fornecedor"
          successTitle="Fornecedor Homologado"
          successDescription="A empresa foi adicionada ao catálogo de parceiros."
          fields={[
            { id: "nome", label: "Razão Social / Nome", placeholder: "Ex: Portobello Shop" },
            {
              id: "especialidade",
              label: "Especialidade",
              placeholder: "Ex: Revestimentos Cerâmicos",
            },
            { id: "cnpj", label: "CNPJ", placeholder: "Ex: 00.000.000/0001-00" },
            { id: "telefone", label: "Telefone / WhatsApp", placeholder: "Ex: (11) 99999-8888" },
            { id: "email", label: "E-mail de Contato", placeholder: "Ex: vendas@empresa.com" },
            {
              id: "obs",
              label: "Avaliação Inicial / Notas",
              placeholder: "Condições de pagamento, prazos...",
              textarea: true,
            },
          ]}
        />
      }
    >
      {/* Top Supplier KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KpiCard
          label="Parceiros Homologados"
          value={`${list.length} empresas`}
          isPositive={true}
          sub="Especialistas em acabamento"
          icon={Truck}
          tone="gold"
        />
        <KpiCard
          label="Média de Desempenho"
          value="4.7 / 5.0"
          isPositive={true}
          sub="Avaliação de pontualidade e qualidade"
          icon={Star}
          tone="emerald"
        />
        <KpiCard
          label="Ordens de Compra Ativas"
          value="84 ordens"
          isPositive={true}
          sub="Comprovantes e notas emitidos"
          icon={FileText}
          tone="amber"
        />
      </div>

      {/* Control Bar: Search & View Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/40 pb-3">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            placeholder="Buscar por nome, especialidade ou CNPJ..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 h-9 text-xs bg-muted/30 border-border/60 rounded-xl"
          />
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-muted/20 border border-border/40">
          <button
            onClick={() => setViewMode("cards")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
              viewMode === "cards"
                ? "bg-card text-foreground border border-border/50"
                : "text-muted-foreground"
            }`}
          >
            Grade de Cards
          </button>
          <button
            onClick={() => setViewMode("table")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
              viewMode === "table"
                ? "bg-card text-foreground border border-border/50"
                : "text-muted-foreground"
            }`}
          >
            Tabela Direta
          </button>
        </div>
      </div>

      {/* View Mode 1: Cards Grid */}
      {viewMode === "cards" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredList.map((item) => (
            <GlassCard
              key={item.n}
              className="p-5 space-y-4 border-border/60 hover:border-amber-500/40"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <h3 className="font-bold text-sm text-foreground">{item.n}</h3>
                  <Badge variant="secondary" className="text-[10px] font-medium bg-muted/50">
                    {item.esp}
                  </Badge>
                </div>
                <span className="flex items-center gap-1 text-xs font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
                  <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                  {item.nota}
                </span>
              </div>

              <div className="space-y-1.5 text-xs text-muted-foreground pt-1 border-t border-border/30">
                <div className="flex items-center gap-2">
                  <Building2 className="h-3.5 w-3.5 text-muted-foreground/70" />
                  <span className="font-mono text-[11px]">{item.cnpj}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-muted-foreground/70" />
                  <span>{item.tel}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-muted-foreground/70" />
                  <span className="truncate">{item.mail}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-border/30">
                <span className="text-[11px] text-muted-foreground">
                  <strong className="text-foreground">{item.pedidos}</strong> pedidos executados
                </span>

                <HistoryDialog
                  trigger={
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 text-xs font-semibold text-amber-500 hover:text-amber-400 hover:bg-amber-500/10 cursor-pointer"
                    >
                      Ver Histórico
                    </Button>
                  }
                  title={`Histórico · ${item.n}`}
                  description={`Histórico recente de contratações e entregas com ${item.n}.`}
                  items={item.historico}
                />
              </div>
            </GlassCard>
          ))}
        </div>
      ) : (
        /* View Mode 2: Table */
        <GlassCard>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border/40 text-muted-foreground uppercase text-[10px] font-bold tracking-wider font-mono">
                  <th className="py-2.5 px-3">Empresa / Razão Social</th>
                  <th className="py-2.5 px-3">Especialidade</th>
                  <th className="py-2.5 px-3">CNPJ</th>
                  <th className="py-2.5 px-3">Contato</th>
                  <th className="py-2.5 px-3 text-center">Nota</th>
                  <th className="py-2.5 px-3 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/30">
                {filteredList.map((item) => (
                  <tr key={item.n} className="hover:bg-muted/20 transition-colors">
                    <td className="py-3 px-3 font-bold text-foreground">{item.n}</td>
                    <td className="py-3 px-3 text-muted-foreground">{item.esp}</td>
                    <td className="py-3 px-3 font-mono text-muted-foreground">{item.cnpj}</td>
                    <td className="py-3 px-3 text-muted-foreground">
                      {item.tel} • {item.mail}
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span className="inline-flex items-center gap-1 font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full text-[10px]">
                        <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                        {item.nota}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <HistoryDialog
                        trigger={
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs font-semibold cursor-pointer"
                          >
                            Histórico
                          </Button>
                        }
                        title={`Histórico · ${item.n}`}
                        description={`Histórico recente de contratações com ${item.n}.`}
                        items={item.historico}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}
    </PageShell>
  );
}
