"use client";

import { Button } from "@/app/_components/ui/button";
import { BotIcon, Loader2Icon, SendIcon, CrownIcon } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { sendChatMessage } from "../_actions/chat";
import Navbar from "../_components/navbar";
import Markdown from "react-markdown";
import { ScrollArea } from "@/app/_components/ui/scroll-area";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatPage() {
  const router = useRouter();
  const { user, isLoaded } = useUser();
  const hasPremiumPlan = user?.publicMetadata?.subscriptionPlan === "premium";

  useEffect(() => {
    if (isLoaded && !hasPremiumPlan) {
      router.push("/subscription");
    }
  }, [isLoaded, hasPremiumPlan, router]);

  return (
    <>
      <Navbar />
      {!hasPremiumPlan ? (
        <div className="mx-auto flex h-[calc(100vh-73px)] max-w-md flex-col items-center justify-center gap-4 p-4 text-center">
          <CrownIcon className="text-primary h-16 w-16" />
          <h1 className="text-2xl font-bold">Conteúdo Premium</h1>
          <p className="text-muted-foreground">
            Você precisa de um plano premium para acessar o Chat IA.
          </p>
          <Button onClick={() => router.push("/subscription")} size="lg">
            Assinar plano premium
          </Button>
        </div>
      ) : (
        isLoaded && <ChatView />
      )}
    </>
  );
}

function ChatView() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    try {
      const reply = await sendChatMessage([...messages, userMsg]);
      setMessages((prev) => [...prev, { role: "assistant", content: reply || "" }]);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-73px)] max-w-3xl flex-col p-4">
      <div className="mb-4 flex items-center gap-2">
        <BotIcon className="text-primary" />
        <h1 className="text-2xl font-bold">Chat IA</h1>
      </div>

      <ScrollArea className="flex-1 rounded-lg border p-4">
        {messages.length === 0 && (
          <p className="text-muted-foreground text-center">
            Pergunte sobre suas financas. Ex: &quot;Quanto gastei em alimentacao esse mes?&quot;
          </p>
        )}
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`mb-4 rounded-lg p-3 ${
              msg.role === "user" ? "bg-primary ml-12 text-white" : "bg-muted mr-12"
            }`}
          >
            <Markdown>{msg.content}</Markdown>
          </div>
        ))}
        <div ref={scrollRef} />
      </ScrollArea>

      <div className="mt-4 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Digite sua pergunta..."
          className="border-input bg-background focus:ring-primary flex-1 rounded-lg border px-4 py-2 text-sm outline-none focus:ring-2"
          disabled={loading}
        />
        <Button onClick={handleSend} disabled={loading}>
          {loading ? <Loader2Icon className="animate-spin" /> : <SendIcon />}
        </Button>
      </div>
    </div>
  );
}
