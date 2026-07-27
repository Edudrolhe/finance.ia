"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { ptBR } from "react-day-picker/locale";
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
  const [pos, setPos] = React.useState({ top: 0, left: 0 });

  React.useEffect(() => {
    if (!open) return;
    const update = () => {
      if (triggerRef.current) {
        const r = triggerRef.current.getBoundingClientRect();
        const calWidth = 300;
        const calHeight = 360;
        const center = r.left + r.width / 2 - calWidth / 2;
        const top =
          r.bottom + 4 + calHeight > window.innerHeight ? r.top - calHeight - 4 : r.bottom + 4;
        setPos({ top, left: Math.max(8, center) });
      }
    };
    update();
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    const handleClickOutside = (e: MouseEvent) => {
      const el = document.getElementById("datepicker-portal");
      if (
        el &&
        !el.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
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
      {open &&
        createPortal(
          <div
            id="datepicker-portal"
            className="bg-popover text-popover-foreground fixed z-[100] w-[300px] rounded-lg border p-0 shadow-md"
            style={{ top: pos.top, left: pos.left }}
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
          </div>,
          document.body,
        )}
    </div>
  );
};
