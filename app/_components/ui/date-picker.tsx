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
  const [position, setPosition] = React.useState({ top: 0, left: 0 });

  React.useEffect(() => {
    if (!open) return;
    const updatePosition = () => {
      if (triggerRef.current && dropdownRef.current) {
        const triggerRect = triggerRef.current.getBoundingClientRect();
        const dropdownWidth = dropdownRef.current.offsetWidth;
        const center = triggerRect.left + triggerRect.width / 2 - dropdownWidth / 2;
        setPosition({ top: triggerRect.bottom + 4, left: Math.max(8, center) });
      }
    };
    updatePosition();
    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);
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
    return () => {
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
      document.removeEventListener("mousedown", handleClickOutside);
    };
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
          className="bg-popover text-popover-foreground fixed z-50 w-auto rounded-lg border p-0 shadow-md"
          style={{ top: position.top, left: position.left }}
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
