"use client";

import * as React from "react";
import { cn } from "@/app/_lib/utils";
import { ChevronDownIcon } from "lucide-react";

interface SelectNativeProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  className?: string;
}

const SelectNative = React.forwardRef<HTMLSelectElement, SelectNativeProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div className="relative">
        <select
          ref={ref}
          className={cn(
            "border-input placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:border-destructive flex h-9 w-full appearance-none items-center justify-between rounded-lg border bg-transparent px-3 py-1 pr-8 text-sm shadow-xs transition-shadow focus-visible:ring-[3px] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
            className,
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2" />
      </div>
    );
  },
);
SelectNative.displayName = "SelectNative";

export { SelectNative };
