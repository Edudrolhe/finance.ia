"use client";

import { Button } from "@/app/_components/ui/button";
import { useState, useEffect } from "react";
import { Loader2Icon } from "lucide-react";

interface AcquirePlanButtonProps {
  hasPremiumPlan: boolean;
}

export default function AcquirePlanButton({ hasPremiumPlan }: AcquirePlanButtonProps) {
  const [loading, setLoading] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [subData, setSubData] = useState(null) as any;

  useEffect(() => {
    if (hasPremiumPlan) {
      fetch("/api/stripe/subscription")
        .then((r) => r.json())
        .then((data) => setSubData(data))
        .catch(console.error);
    }
  }, [hasPremiumPlan]);

  if (hasPremiumPlan && !subData) {
    return (
      <Button className="w-full" disabled>
        <Loader2Icon className="animate-spin" />
        Carregando...
      </Button>
    );
  }

  const handleClick = async () => {
    if (hasPremiumPlan) return;
    setLoading(true);
    const res = await fetch("/api/stripe/checkout", { method: "POST" });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
    else setLoading(false);
  };

  const handleCancel = async () => {
    if (!confirm("Tem certeza que deseja cancelar a assinatura?")) return;
    setLoading(true);
    await fetch("/api/stripe/cancel", { method: "POST" });
    window.location.reload();
  };

  if (hasPremiumPlan && subData) {
    return (
      <div className="space-y-4">
        <div className="space-y-2 rounded-lg border p-4">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Status</span>
            <span className="font-medium text-green-500">Ativo</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Valor</span>
            <span className="font-medium">
              R$ {subData.amount / 100}/{subData.interval}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Próxima cobrança</span>
            <span className="font-medium">{subData.currentPeriodEnd}</span>
          </div>
        </div>
        <Button variant="destructive" className="w-full" onClick={handleCancel} disabled={loading}>
          {loading && <Loader2Icon className="animate-spin" />}
          Cancelar Assinatura
        </Button>
      </div>
    );
  }

  return (
    <Button className="w-full" onClick={handleClick} disabled={loading}>
      {loading ? "Redirecionando..." : "Adquirir Plano"}
    </Button>
  );
}
