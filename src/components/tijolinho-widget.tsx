import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  processTijolinhoQuery,
  TijolinhoMessage,
  TIJOLINHO_QUICK_PROMPTS,
} from "@/lib/tijolinho-ai";
import { Send, Sparkles, User, RefreshCw, X, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function TijolinhoWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<TijolinhoMessage[]>([
    {
      id: "w-init",
      sender: "tijolinho",
      timestamp: new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "America/Sao_Paulo",
      }),
      text: "🧱 **Olá! Sou o Tijolinho.** Pergunte-me qualquer coisa sobre finanças, fornecedores, contas ou riscos da sua obra!",
    },
  ]);
  const [query, setQuery] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || query;
    if (!text.trim() || isTyping) return;

    const userMsg: TijolinhoMessage = {
      id: `w-usr-${Date.now()}`,
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "America/Sao_Paulo",
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setQuery("");
    setIsTyping(true);

    try {
      const res = await processTijolinhoQuery(text);
      setMessages((prev) => [...prev, res]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          className="fixed bottom-20 md:bottom-5 right-4 md:right-5 z-40 h-12 w-12 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 text-black font-extrabold shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all cursor-pointer ring-4 ring-amber-500/20 group"
          title="Abrir Assistente Tijolinho IA"
        >
          <span className="text-2xl group-hover:rotate-12 transition-transform">🧱</span>
          <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-emerald-500 ring-2 ring-background animate-pulse" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={12}
        className="w-[360px] sm:w-[420px] rounded-2xl border-border/80 bg-card/95 backdrop-blur-2xl p-0 shadow-2xl overflow-hidden flex flex-col h-[520px]"
      >
        {/* Widget Header */}
        <div className="p-3.5 border-b border-border/60 bg-muted/30 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-xl bg-amber-500/20 border border-amber-500/30 grid place-items-center text-base">
              🧱
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-xs font-bold text-foreground">Tijolinho IA</h3>
                <Badge className="text-[8px] px-1 py-0 bg-amber-500/20 text-amber-500 border-amber-500/30">
                  Residencial Alphaville
                </Badge>
              </div>
              <p className="text-[10px] text-muted-foreground">Assistente Virtual da Obra</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Link
              to="/tijolinho"
              from="/"
              onClick={() => setOpen(false)}
              className="p-1.5 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted/50 transition-colors"
              title="Expandir Tela Cheia"
            >
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              onClick={() => setOpen(false)}
              className="p-1.5 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted/50 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Quick Prompts Bar */}
        <div className="p-2 border-b border-border/40 bg-muted/10 flex items-center gap-1.5 overflow-x-auto shrink-0 scrollbar-none">
          <button
            onClick={() => handleSend("Quanto gastei?")}
            className="px-2.5 py-1 rounded-lg bg-background/80 border border-border/40 text-[10px] font-medium text-foreground hover:bg-amber-500/10 whitespace-nowrap"
          >
            Quanto gastei?
          </button>
          <button
            onClick={() => handleSend("Quanto falta?")}
            className="px-2.5 py-1 rounded-lg bg-background/80 border border-border/40 text-[10px] font-medium text-foreground hover:bg-amber-500/10 whitespace-nowrap"
          >
            Quanto falta?
          </button>
          <button
            onClick={() => handleSend("Qual fornecedor atrasou?")}
            className="px-2.5 py-1 rounded-lg bg-background/80 border border-border/40 text-[10px] font-medium text-foreground hover:bg-amber-500/10 whitespace-nowrap"
          >
            Fornecedor atrasado?
          </button>
          <button
            onClick={() => handleSend("Quais contas vencem?")}
            className="px-2.5 py-1 rounded-lg bg-background/80 border border-border/40 text-[10px] font-medium text-foreground hover:bg-amber-500/10 whitespace-nowrap"
          >
            Contas a vencer?
          </button>
        </div>

        {/* Message Stream */}
        <div className="flex-1 p-3 space-y-3 overflow-y-auto">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-2 text-xs ${
                m.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
              }`}
            >
              <div
                className={`h-6 w-6 rounded-lg shrink-0 flex items-center justify-center text-[10px] font-bold ${
                  m.sender === "user" ? "bg-amber-500 text-black" : "bg-muted text-foreground"
                }`}
              >
                {m.sender === "user" ? <User className="h-3 w-3" /> : "🧱"}
              </div>
              <div
                className={`p-2.5 rounded-xl max-w-[82%] leading-relaxed ${
                  m.sender === "user"
                    ? "bg-amber-500 text-black font-medium"
                    : "bg-muted/40 border border-border/50 text-foreground"
                }`}
              >
                <div className="whitespace-pre-wrap">{m.text}</div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="text-[10px] text-muted-foreground flex items-center gap-1.5 pl-8">
              <Sparkles className="h-3 w-3 text-amber-500 animate-spin" />
              Tijolinho consultando dados...
            </div>
          )}
        </div>

        {/* Footer Input */}
        <div className="p-2.5 border-t border-border/50 bg-muted/20 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-1.5"
          >
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Digite sua dúvida sobre a obra..."
              className="h-8 text-xs rounded-lg bg-background"
            />
            <Button
              type="submit"
              disabled={!query.trim() || isTyping}
              size="sm"
              className="h-8 px-2.5 bg-amber-500 text-black font-bold hover:bg-amber-600 rounded-lg shrink-0"
            >
              <Send className="h-3 w-3" />
            </Button>
          </form>
        </div>
      </PopoverContent>
    </Popover>
  );
}
