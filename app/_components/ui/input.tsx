"use client";

import * as React from "react";

import { cn } from "@/app/_lib/utils";
import { useHoverStyle } from "@/app/_lib/use-hover-style";

function Input({ className, type, onChange, value, ...props }: React.ComponentProps<"input">) {
  useHoverStyle();
  const [hasValue, setHasValue] = React.useState(() =>
    typeof value === "string" ? value.length > 0 : Boolean(value),
  );

  return (
    <input
      type={type}
      data-slot="input"
      value={value}
      data-hover-red={hasValue || undefined}
      onChange={(e) => {
        setHasValue(e.target.value.length > 0);
        onChange?.(e);
      }}
      className={cn(
        "border-input placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-ring/50 flex h-9 w-full rounded-lg border bg-transparent px-3 py-1 text-sm shadow-xs transition-shadow focus-visible:ring-[3px] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
