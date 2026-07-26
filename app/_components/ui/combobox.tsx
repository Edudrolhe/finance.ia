"use client";

import * as React from "react";
import { CommandEmpty, CommandInput, CommandItem, CommandList, CommandRoot } from "cmdk";
import { cn } from "@/app/_lib/utils";
import { useHoverStyle } from "@/app/_lib/use-hover-style";
import { CheckIcon, ChevronDownIcon, SearchIcon } from "lucide-react";

interface ComboboxProps {
  value: string;
  onValueChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
}

function Combobox({
  value,
  onValueChange,
  options,
  placeholder = "Selecione...",
  searchPlaceholder = "Pesquisar...",
  emptyMessage = "Nenhum resultado.",
}: ComboboxProps) {
  useHoverStyle();
  const [open, setOpen] = React.useState(false);
  const selected = Boolean(value);
  const selectedOption = options.find((opt) => opt.value === value);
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
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={open ? "combobox-list" : undefined}
        data-hover-red={selected || undefined}
        onClick={() => setOpen(!open)}
        className={cn(
          "border-input placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-ring/50 flex h-9 w-full items-center justify-between rounded-lg border bg-transparent px-3 py-1 text-sm shadow-xs transition-shadow focus-visible:ring-[3px] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
        )}
      >
        {selectedOption?.label ?? placeholder}
        <ChevronDownIcon className="size-4 shrink-0 opacity-50" />
      </button>
      {open && (
        <div
          ref={dropdownRef}
          className="bg-popover text-popover-foreground absolute z-50 mt-1 w-full rounded-lg border p-0 shadow-md outline-none"
        >
          <CommandRoot>
            <div className="flex items-center border-b px-3">
              <SearchIcon className="mr-2 size-4 shrink-0 opacity-50" />
              <CommandInput
                placeholder={searchPlaceholder}
                className="placeholder:text-muted-foreground flex h-10 w-full bg-transparent py-3 text-sm outline-none disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>
            <CommandList
              id="combobox-list"
              className="max-h-60 overflow-x-hidden overflow-y-auto p-1"
            >
              <CommandEmpty className="text-muted-foreground py-6 text-center text-sm">
                {emptyMessage}
              </CommandEmpty>
              {options.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.value}
                  onSelect={(currentValue) => {
                    onValueChange(currentValue);
                    setOpen(false);
                  }}
                  className="data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground relative flex cursor-default items-center rounded-md px-2 py-1.5 pr-8 text-sm outline-none select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50"
                >
                  {option.label}
                  {option.value === value && <CheckIcon className="absolute right-2 size-4" />}
                </CommandItem>
              ))}
            </CommandList>
          </CommandRoot>
        </div>
      )}
    </div>
  );
}

export { Combobox };
