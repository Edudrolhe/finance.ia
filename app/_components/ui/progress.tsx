import { cn } from "@/app/_lib/utils";

function Progress({ value, className }: { value: number; className?: string }) {
  return (
    <div
      data-slot="progress"
      className={cn("bg-secondary relative h-2 w-full overflow-hidden rounded-full", className)}
    >
      <div
        className="bg-primary h-full transition-all"
        style={{ width: `${Math.min(value, 100)}%` }}
      />
    </div>
  );
}

export { Progress };
