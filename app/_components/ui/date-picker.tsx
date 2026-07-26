"use client";

import * as React from "react";
import { ptBR } from "date-fns/locale";
import { Calendar as CalendarIcon } from "lucide-react";

import { cn } from "@/app/_lib/utils";
import { useHoverStyle } from "@/app/_lib/use-hover-style";
import { Button } from "./button";
import { Calendar } from "./calendar";

interface DatePickerProps {
  value?: Date;
  onChange?: (date: Date | undefined) => void;
}

export const DatePicker = ({ value, onChange }: DatePickerProps) => {
  useHoverStyle();
  const [open, setOpen] = React.useState(false);
  const selected = Boolean(value);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <div className="relative">
      <Button
        ref={triggerRef}
        type="button"
        variant="outline"
        data-hover-red={selected || undefined}
        onClick={() => setOpen(!open)}
        className={cn(
          "border-input w-full justify-start text-left font-normal",
          !value && "text-muted-foreground",
        )}
      >
        <CalendarIcon className="mr-2 h-4 w-4" />
        {value ? (
          new Date(value).toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          })
        ) : (
          <span>Selecione uma data...</span>
        )}
      </Button>
      {open && (
        <div
          ref={dropdownRef}
          className="bg-popover text-popover-foreground absolute z-50 mt-1 w-auto rounded-lg border p-0 shadow-md"
        >
          <Calendar
            mode="single"
            selected={value}
            onSelect={(date) => {
              onChange?.(date as Date | undefined);
              setOpen(false);
            }}
            autoFocus
            locale={ptBR}
          />
        </div>
      )}
    </div>
  );
};
