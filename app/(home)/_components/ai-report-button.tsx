"use client";

import { Button } from "@/app/_components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/_components/ui/dialog";
import { BotIcon, CrownIcon, FileDownIcon, Loader2Icon } from "lucide-react";
import { generateAiReport } from "../_actions/generate-ai-report";
import { useState, useRef } from "react";
import { ScrollArea } from "@/app/_components/ui/scroll-area";
import Markdown from "react-markdown";
import { useRouter } from "next/navigation";

interface AiReportButtonProps {
  hasPremiumPlan: boolean;
  month: string;
}

const AiReportButton = ({ month, hasPremiumPlan }: AiReportButtonProps) => {
  const router = useRouter();
  const reportRef = useRef<HTMLDivElement>(null);
  const [report, setReport] = useState<string | null>(null);
  const [reportIsLoading, setReportIsLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);

  if (!hasPremiumPlan) {
    return (
      <Button onClick={() => router.push("/subscription")}>
        <CrownIcon />
        Acessar Relatório IA
      </Button>
    );
  }

  const handleGenerateReportClick = async () => {
    try {
      setReportIsLoading(true);
      const aiReport = await generateAiReport({ month });
      setReport(aiReport);
    } catch (error) {
      console.error(error);
    } finally {
      setReportIsLoading(false);
    }
  };

  const handleExportPdf = async () => {
    if (!report) return;
    const win = window.open("", "_blank");
    if (!win) return;
    win.document
      .write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Relatório Financeiro</title><style>
      body { font-family: Arial, sans-serif; padding: 40px; color: #333; background: #fff; font-size: 14px; line-height: 1.6; }
      h1, h2, h3, h4, h5, h6 { color: #1a1a2e; }
      strong { color: #1a1a2e; }
      ul { padding-left: 20px; }
      li { margin-bottom: 4px; }
      @media print { @page { margin: 15mm; } }
    </style></head><body>
    <h1 style="text-align:center;margin-bottom:30px">Relatório Financeiro</h1>
    ${document.getElementById("pdf-report")?.innerHTML || ""}
    <p style="margin-top:40px;font-size:12px;color:#999;text-align:center">Relatório gerado automaticamente.</p>
    </body></html>`);
    win.document.close();
    setTimeout(() => {
      win.print();
    }, 500);
    setPdfLoading(false);
  };

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) {
          setReport(null);
        }
      }}
    >
      <DialogTrigger render={<Button variant="ghost" />}>
        Relatório IA
        <BotIcon />
      </DialogTrigger>
      <DialogContent className="max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Relatório IA</DialogTitle>
          <DialogDescription>
            Use inteligência artificial para gerar um relatório com insights sobre suas finanças.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="prose prose-h3:text-white prose-h4:text-white prose-strong:text-white max-h-[450px] text-white">
          <div ref={reportRef} id="pdf-report">
            <Markdown>{report}</Markdown>
          </div>
        </ScrollArea>
        <DialogFooter>
          {report && (
            <Button variant="outline" onClick={handleExportPdf} disabled={pdfLoading}>
              {pdfLoading ? <Loader2Icon className="animate-spin" /> : <FileDownIcon />}
              Exportar PDF
            </Button>
          )}
          <DialogClose render={<Button variant="ghost" />}>Cancelar</DialogClose>
          <Button onClick={handleGenerateReportClick} disabled={reportIsLoading}>
            {reportIsLoading && <Loader2Icon className="animate-spin" />}
            Gerar relatório
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AiReportButton;
