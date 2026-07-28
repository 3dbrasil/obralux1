import { useEffect, useState } from "react";
import { Sun, Moon, Monitor } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark" | "system">("dark");

  useEffect(() => {
    const saved = localStorage.getItem("obralux-theme") as "light" | "dark" | "system" | null;
    if (saved) {
      setTheme(saved);
      applyTheme(saved);
    } else {
      // Default dark theme for luxury SaaS look
      applyTheme("dark");
    }
  }, []);

  const applyTheme = (t: "light" | "dark" | "system") => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");

    if (t === "system") {
      const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (systemDark) root.classList.add("dark");
      else root.classList.add("light");
    } else {
      root.classList.add(t);
    }
  };

  const handleSelect = (nextTheme: "light" | "dark" | "system") => {
    setTheme(nextTheme);
    localStorage.setItem("obralux-theme", nextTheme);
    applyTheme(nextTheme);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 rounded-full border border-border/50 bg-muted/20 text-muted-foreground hover:bg-muted/40 hover:text-foreground transition-all"
        >
          {theme === "light" ? (
            <Sun className="h-4 w-4 text-amber-500 transition-transform duration-300" />
          ) : (
            <Moon className="h-4 w-4 text-indigo-400 transition-transform duration-300" />
          )}
          <span className="sr-only">Alternar tema</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-36 rounded-xl border-border/70 backdrop-blur-xl"
      >
        <DropdownMenuItem
          onClick={() => handleSelect("light")}
          className="flex items-center gap-2 text-xs font-medium cursor-pointer"
        >
          <Sun className="h-3.5 w-3.5 text-amber-500" />
          Modo Claro
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => handleSelect("dark")}
          className="flex items-center gap-2 text-xs font-medium cursor-pointer"
        >
          <Moon className="h-3.5 w-3.5 text-indigo-400" />
          Modo Escuro
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => handleSelect("system")}
          className="flex items-center gap-2 text-xs font-medium cursor-pointer"
        >
          <Monitor className="h-3.5 w-3.5 text-muted-foreground" />
          Sistema
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
