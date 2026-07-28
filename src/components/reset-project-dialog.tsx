import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { projectStore, useProject } from "@/lib/project-store";
import {
  RotateCcw,
  PlusCircle,
  Building2,
  Users,
  CalendarDays,
  DollarSign,
  MapPin,
  Sparkles,
  AlertTriangle,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";

export function ResetProjectDialog({
  trigger,
  className = "",
}: {
  trigger?: React.ReactNode;
  className?: string;
}) {
  const activeProject = useProject();
  const [open, setOpen] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [client, setClient] = useState("");
  const [engineer, setEngineer] = useState("");
  const [architect, setArchitect] = useState("");
  const [contractor, setContractor] = useState("");
  const [teamMembersText, setTeamMembersText] = useState("");
  const [startDate, setStartDate] = useState(new Date().toISOString().split("T")[0]);
  const [endDate, setEndDate] = useState(
    new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
  );
  const [budget, setBudget] = useState("");
  const [address, setAddress] = useState("");
  const [area, setArea] = useState("");

  const handleOpen = (val: boolean) => {
    setOpen(val);
    if (val && !showConfirm) {
      // Pre-fill with current values or defaults
      setName("");
      setClient("");
      setEngineer("");
      setArchitect("");
      setContractor("");
      setTeamMembersText("");
      setStartDate(new Date().toISOString().split("T")[0]);
      setEndDate(new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]);
      setBudget("");
      setAddress("");
      setArea("");
      setShowConfirm(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const teamList = teamMembersText
      ? teamMembersText
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      : [];

    projectStore.resetToZero({
      name,
      client,
      engineer,
      architect,
      contractor,
      teamMembers: teamList,
      startDate,
      endDate,
      budget: budget ? parseFloat(budget) : undefined,
      address,
      area: area ? parseFloat(area) : undefined,
    });

    setOpen(false);
    setShowConfirm(false);
  };

  const handleRestoreDemo = () => {
    projectStore.restoreDemo();
    setOpen(false);
    setShowConfirm(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpen}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button
            variant="outline"
            className={`gap-2 rounded-xl border-amber-500/30 bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 hover:text-amber-400 font-semibold text-xs shadow-sm transition-all cursor-pointer ${className}`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Começar Obra do Zero</span>
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="max-w-xl rounded-2xl border-border/80 bg-background/95 backdrop-blur-2xl p-6 shadow-2xl">
        <DialogHeader className="space-y-2 border-b border-border/50 pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl text-primary-foreground shadow-sm"
                style={{ background: "var(--gradient-primary)" }}
              >
                <Building2 className="h-4.5 w-4.5" />
              </div>
              <div>
                <DialogTitle className="text-lg font-bold tracking-tight">
                  Iniciar Nova Obra do Zero
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground">
                  Limpe todos os dados de exemplo e configure sua obra real.
                </DialogDescription>
              </div>
            </div>
            {activeProject.isCustom && (
              <Badge
                variant="secondary"
                className="bg-emerald-500/15 text-emerald-500 border border-emerald-500/30 text-[10px] px-2 py-0.5 rounded-full"
              >
                Obra Personalizada Ativa
              </Badge>
            )}
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          {/* Section 1: Informações Gerais */}
          <div className="space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <Building2 className="h-3.5 w-3.5 text-amber-500" />
              <span>1. Identificação da Obra</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-muted-foreground">
                  Nome da Obra / Projeto <span className="text-amber-500">*</span>
                </label>
                <Input
                  required
                  placeholder="Ex: Casa Residencial Jardins Lote 08"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="rounded-xl bg-muted/30 text-xs border-border/60 focus:border-amber-500/50"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-muted-foreground">
                  Cliente / Proprietário
                </label>
                <Input
                  placeholder="Ex: Dr. Fernando Vasconcelos"
                  value={client}
                  onChange={(e) => setClient(e.target.value)}
                  className="rounded-xl bg-muted/30 text-xs border-border/60 focus:border-amber-500/50"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Envolvidos e Equipe */}
          <div className="space-y-3 pt-1 border-t border-border/40">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <Users className="h-3.5 w-3.5 text-amber-500" />
              <span>2. Envolvidos & Equipe Técnica</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-muted-foreground">
                  Engenheiro Resp.
                </label>
                <Input
                  placeholder="Eng. Lucas Silva"
                  value={engineer}
                  onChange={(e) => setEngineer(e.target.value)}
                  className="rounded-xl bg-muted/30 text-xs border-border/60 focus:border-amber-500/50"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-muted-foreground">
                  Arquiteto(a)
                </label>
                <Input
                  placeholder="Arq. Marianna Lima"
                  value={architect}
                  onChange={(e) => setArchitect(e.target.value)}
                  className="rounded-xl bg-muted/30 text-xs border-border/60 focus:border-amber-500/50"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-muted-foreground">
                  Mestre de Obras
                </label>
                <Input
                  placeholder="Mestre Antonio"
                  value={contractor}
                  onChange={(e) => setContractor(e.target.value)}
                  className="rounded-xl bg-muted/30 text-xs border-border/60 focus:border-amber-500/50"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-medium text-muted-foreground">
                Outros Envolvidos / Equipe (separados por vírgula)
              </label>
              <Input
                placeholder="Ex: Pedro Aço (Serralheiro), Claudia (Designer), Tio João (Eletricista)"
                value={teamMembersText}
                onChange={(e) => setTeamMembersText(e.target.value)}
                className="rounded-xl bg-muted/30 text-xs border-border/60 focus:border-amber-500/50"
              />
            </div>
          </div>

          {/* Section 3: Período e Metadados */}
          <div className="space-y-3 pt-1 border-t border-border/40">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <CalendarDays className="h-3.5 w-3.5 text-amber-500" />
              <span>3. Período & Orçamento</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-muted-foreground">
                  Data de Início <span className="text-amber-500">*</span>
                </label>
                <Input
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="rounded-xl bg-muted/30 text-xs border-border/60 focus:border-amber-500/50"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-muted-foreground">
                  Data de Término Estimada <span className="text-amber-500">*</span>
                </label>
                <Input
                  type="date"
                  required
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="rounded-xl bg-muted/30 text-xs border-border/60 focus:border-amber-500/50"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-muted-foreground">
                  Orçamento Total (R$)
                </label>
                <Input
                  type="number"
                  placeholder="Ex: 1200000"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="rounded-xl bg-muted/30 text-xs border-border/60 focus:border-amber-500/50"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-muted-foreground">
                  Área Construída (m²)
                </label>
                <Input
                  type="number"
                  placeholder="Ex: 350"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="rounded-xl bg-muted/30 text-xs border-border/60 focus:border-amber-500/50"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-muted-foreground">
                  Endereço/Cidade
                </label>
                <Input
                  placeholder="Ex: Alphaville, SP"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="rounded-xl bg-muted/30 text-xs border-border/60 focus:border-amber-500/50"
                />
              </div>
            </div>
          </div>

          {/* Alert Notice */}
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 flex items-start gap-2.5 text-xs text-amber-200/90 leading-relaxed">
            <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <strong>Atenção:</strong> Ao confirmar, os lançamentos e registros de exemplo serão
              redefinidos para que você inicie o planejamento desta nova obra do zero.
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-border/50 gap-2 flex-wrap">
            <Button
              type="button"
              variant="ghost"
              onClick={handleRestoreDemo}
              className="text-xs text-muted-foreground hover:text-foreground gap-1.5"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Restaurar Exemplo Demo
            </Button>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                className="rounded-xl text-xs"
              >
                Cancelar
              </Button>

              <Button
                type="submit"
                className="rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs gap-1.5 shadow-md cursor-pointer"
              >
                <PlusCircle className="h-4 w-4" />
                Criar Obra do Zero
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
