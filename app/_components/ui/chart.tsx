"use client";

import * as React from "react";
import { cn } from "@/app/_lib/utils";

type ChartConfig = Record<string, { label: string; color: string }>;

const ChartContext = React.createContext<ChartConfig | null>(null);

function useChartConfig() {
  const config = React.useContext(ChartContext);
  if (!config) throw new Error("ChartContainer must be used within a ChartProvider");
  return config;
}

function ChartContainer({
  config,
  className,
  children,
}: {
  config: ChartConfig;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <ChartContext.Provider value={config}>
      <div
        data-slot="chart"
        className={cn("text-sm", className)}
        style={
          {
            "--color-investment": config.INVESTMENT?.color,
            "--color-deposit": config.DEPOSIT?.color,
            "--color-expense": config.EXPENSE?.color,
          } as React.CSSProperties
        }
      >
        {children}
      </div>
    </ChartContext.Provider>
  );
}

function ChartTooltip({ cursor, content }: { cursor?: boolean; content: React.ReactNode }) {
  return <></>;
}

function ChartTooltipContent({
  hideLabel,
  ...props
}: {
  hideLabel?: boolean;
  [key: string]: unknown;
}) {
  return null;
}

export type { ChartConfig };
export { ChartContainer, ChartTooltip, ChartTooltipContent };
