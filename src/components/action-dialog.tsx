"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type DialogField = {
  id: string;
  label: string;
  placeholder?: string;
  type?: "text" | "number" | "date";
  textarea?: boolean;
  options?: string[];
  defaultValue?: string;
};

type FormActionDialogProps = {
  trigger: ReactNode;
  title: string;
  description: string;
  fields: DialogField[];
  submitLabel: string;
  successTitle: string;
  successDescription: string;
};

export function FormActionDialog({
  trigger,
  title,
  description,
  fields,
  submitLabel,
  successTitle,
  successDescription,
}: FormActionDialogProps) {
  const [open, setOpen] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOpen(false);
    toast.success(successTitle, { description: successDescription });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="border-border/80 bg-background/95 backdrop-blur-2xl sm:max-w-2xl rounded-2xl shadow-2xl p-6">
        <DialogHeader className="space-y-1.5 pb-2 border-b border-border/40">
          <DialogTitle className="font-display text-2xl font-bold tracking-tight">
            {title}
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            {description}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-3">
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((field) => (
              <div
                key={field.id}
                className={field.textarea ? "space-y-1.5 sm:col-span-2" : "space-y-1.5"}
              >
                <Label htmlFor={field.id} className="text-xs font-semibold text-foreground">
                  {field.label}
                </Label>
                {field.options ? (
                  <Select defaultValue={field.defaultValue ?? field.options[0]}>
                    <SelectTrigger
                      id={field.id}
                      className="bg-muted/30 border-border/60 rounded-xl h-10 text-xs focus:ring-amber-500/30"
                    >
                      <SelectValue placeholder={field.placeholder} />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-border/70 backdrop-blur-xl">
                      {field.options.map((option) => (
                        <SelectItem key={option} value={option} className="text-xs cursor-pointer">
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : field.textarea ? (
                  <Textarea
                    id={field.id}
                    name={field.id}
                    placeholder={field.placeholder}
                    className="min-h-24 bg-muted/30 border-border/60 rounded-xl text-xs focus:ring-amber-500/30 leading-relaxed"
                  />
                ) : (
                  <Input
                    id={field.id}
                    name={field.id}
                    type={field.type ?? "text"}
                    defaultValue={field.defaultValue}
                    placeholder={field.placeholder}
                    className="bg-muted/30 border-border/60 rounded-xl h-10 text-xs focus:ring-amber-500/30"
                  />
                )}
              </div>
            ))}
          </div>
          <DialogFooter className="gap-2 pt-4 border-t border-border/40">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="rounded-xl h-9 text-xs font-medium cursor-pointer"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="rounded-xl h-9 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm cursor-pointer"
            >
              {submitLabel}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

type HistoryDialogProps = {
  trigger: ReactNode;
  title: string;
  description: string;
  items: { title: string; meta: string; detail: string }[];
};

export function HistoryDialog({ trigger, title, description, items }: HistoryDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="border-border/80 bg-background/95 backdrop-blur-2xl sm:max-w-xl rounded-2xl shadow-2xl p-6">
        <DialogHeader className="space-y-1.5 pb-2 border-b border-border/40">
          <DialogTitle className="font-display text-2xl font-bold tracking-tight">
            {title}
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            {description}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1 pt-2">
          {items.map((item) => (
            <div
              key={`${item.title}-${item.meta}`}
              className="rounded-xl border border-border/50 bg-muted/20 p-3.5 hover:bg-muted/30 transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-foreground">{item.title}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">{item.meta}</p>
                </div>
                <p className="shrink-0 text-xs font-bold tabular-nums text-amber-500">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
