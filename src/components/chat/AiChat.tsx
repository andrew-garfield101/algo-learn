"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Send, Bot, User, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/types";

interface AiChatProps {
  problemId: string;
}

function TypingIndicator() {
  return (
    <div className="mr-auto flex max-w-[80%] items-start gap-2">
      <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-brand-muted text-brand">
        <Bot className="h-3 w-3" />
      </div>
      <div className="rounded-xl rounded-tl-none bg-secondary px-3 py-2">
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 animate-bounce-dot rounded-full bg-muted-foreground" />
          <span className="h-1.5 w-1.5 animate-bounce-dot rounded-full bg-muted-foreground" style={{ animationDelay: "0.16s" }} />
          <span className="h-1.5 w-1.5 animate-bounce-dot rounded-full bg-muted-foreground" style={{ animationDelay: "0.32s" }} />
        </div>
      </div>
    </div>
  );
}

const suggestedPrompts = [
  "Give me a hint",
  "Explain the approach",
  "What's the time complexity?",
];

export default function AiChat({ problemId }: AiChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  async function handleSend(text?: string) {
    const messageText = text || input.trim();
    if (!messageText || loading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: messageText,
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problemId, message: userMessage.content }),
      });
      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.reply ?? "Sorry, something went wrong.",
          createdAt: new Date(),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "Failed to get a response. Please try again.",
          createdAt: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-full flex-col bg-card">
      {/* Header */}
      <div className="flex items-center gap-2 border-b bg-card px-4 py-3">
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-brand text-white shadow-glow">
          <Sparkles className="h-3 w-3" />
        </div>
        <span className="text-sm font-semibold">AI Assistant</span>
        <span className="rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-medium text-success">
          Online
        </span>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 && !loading && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-muted text-brand">
              <Bot className="h-6 w-6" />
            </div>
            <p className="mb-1 text-sm font-medium text-foreground">
              Hi! I&apos;m your AI tutor
            </p>
            <p className="mb-4 text-xs text-muted-foreground">
              Ask me for hints or help debugging
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {suggestedPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handleSend(prompt)}
                  className="rounded-full border bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground transition-colors hover:border-brand/30 hover:bg-brand-muted hover:text-brand"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "flex items-start gap-2 animate-fade-in",
              msg.role === "user" ? "flex-row-reverse" : ""
            )}
          >
            <div
              className={cn(
                "flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full",
                msg.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-brand-muted text-brand"
              )}
            >
              {msg.role === "user" ? (
                <User className="h-3 w-3" />
              ) : (
                <Bot className="h-3 w-3" />
              )}
            </div>
            <div
              className={cn(
                "max-w-[80%] rounded-xl px-3 py-2 text-sm leading-relaxed",
                msg.role === "user"
                  ? "rounded-tr-none bg-primary text-primary-foreground"
                  : "rounded-tl-none bg-secondary text-secondary-foreground"
              )}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {loading && <TypingIndicator />}
      </div>

      {/* Input */}
      <div className="border-t bg-card p-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask for a hint..."
            className="flex-1 rounded-lg border bg-secondary px-3 py-2 text-sm outline-none transition-all placeholder:text-muted-foreground/60 focus:border-brand/40 focus:ring-2 focus:ring-brand/20"
          />
          <Button
            size="icon"
            onClick={() => handleSend()}
            disabled={loading || !input.trim()}
            className="h-9 w-9 bg-gradient-brand shadow-glow transition-all hover:shadow-glow-lg disabled:opacity-40 disabled:shadow-none"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
