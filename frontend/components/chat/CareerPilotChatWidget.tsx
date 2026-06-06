"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MessageCircle,
  Minimize2,
  Send,
  Sparkles,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { ChatMessageBubble } from "./ChatMessageBubble";
import {
  CHAT_BRAND,
  getMockReply,
  QUICK_PROMPTS,
  WELCOME_MESSAGE,
} from "./constants";
import type { ChatMessage } from "./types";

function createMessage(role: ChatMessage["role"], content: string): ChatMessage {
  return {
    id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    role,
    content,
    timestamp: new Date(),
  };
}

export function CareerPilotChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    createMessage("assistant", WELCOME_MESSAGE),
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, open]);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 300);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    setInput("");
    setMessages((prev) => [...prev, createMessage("user", trimmed)]);
    setIsTyping(true);

    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        createMessage("assistant", getMockReply(trimmed)),
      ]);
      setIsTyping(false);
    }, 900);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <>
      {/* Backdrop blur — kept from latest version */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[90] bg-[#0F172A]/15 backdrop-blur-[3px]"
            onClick={() => setOpen(false)}
            aria-hidden
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="fixed bottom-24 right-4 z-[100] flex w-[min(100vw-2rem,400px)] flex-col overflow-hidden rounded-2xl border border-gray-200/90 bg-white shadow-[0_20px_60px_-12px_rgba(42,101,245,0.22),0_0_0_1px_rgba(15,23,42,0.04)] sm:right-6"
            style={{ height: "min(640px, calc(100vh - 7rem))" }}
          >
            {/* Header — theme gradient (original style) */}
            <div className="relative shrink-0 overflow-hidden bg-linear-to-r from-[#0F172A] via-[#1e3a8a] to-[#134e4a] px-4 py-4 text-white">
              <div className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-[#2A65F5]/30 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-10 left-0 size-24 rounded-full bg-[#19D7B5]/25 blur-2xl" />

              <div className="relative flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-linear-to-br from-[#2A65F5] to-[#19D7B5] shadow-lg shadow-[#2A65F5]/30">
                    <Sparkles className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold tracking-tight">
                      {CHAT_BRAND.name}
                    </p>
                    <p className="text-[11px] text-white/70">
                      {CHAT_BRAND.tagline}
                    </p>
                    <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-[#19D7B5]">
                      <span className="size-1.5 animate-pulse rounded-full bg-[#19D7B5]" />
                      {CHAT_BRAND.status}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white"
                    aria-label="Minimize chat"
                  >
                    <Minimize2 className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white"
                    aria-label="Close chat"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-4 overflow-y-auto bg-linear-to-b from-[#F8FAFC] to-white px-4 py-4"
            >
              {messages.map((message) => (
                <ChatMessageBubble key={message.id} message={message} />
              ))}

              {isTyping && (
                <div className="flex items-center gap-2.5">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#2A65F5] to-[#19D7B5] text-white">
                    <Sparkles className="size-4" />
                  </div>
                  <div className="flex items-center gap-1 rounded-2xl rounded-tl-md border border-gray-200/90 bg-white px-4 py-3 shadow-[0_2px_8px_rgba(15,23,42,0.06)]">
                    <span className="size-1.5 animate-bounce rounded-full bg-[#2A65F5] [animation-delay:0ms]" />
                    <span className="size-1.5 animate-bounce rounded-full bg-[#2A65F5] [animation-delay:150ms]" />
                    <span className="size-1.5 animate-bounce rounded-full bg-[#19D7B5] [animation-delay:300ms]" />
                  </div>
                </div>
              )}
            </div>

            {/* Quick prompts — horizontal pills (original style) */}
            <div className="shrink-0 border-t border-gray-100 bg-white px-3 py-2.5">
              <p className="mb-2 px-1 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                Suggested topics
              </p>
              <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt.id}
                    type="button"
                    onClick={() => sendMessage(prompt.message)}
                    disabled={isTyping}
                    className={cn(
                      "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#2A65F5]/25 bg-white px-3 py-1.5 text-xs font-medium text-[#2A65F5] shadow-[0_1px_4px_rgba(42,101,245,0.08)] transition",
                      "hover:border-[#2A65F5]/45 hover:bg-[#EFF6FF] disabled:cursor-not-allowed disabled:opacity-50"
                    )}
                  >
                    <span>{prompt.emoji}</span>
                    {prompt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Input + footer */}
            <form
              onSubmit={handleSubmit}
              className="shrink-0 border-t border-gray-100 bg-white p-3"
            >
              <div className="flex items-end gap-2 rounded-xl border border-gray-200 bg-gray-50/80 p-2 shadow-[0_1px_3px_rgba(15,23,42,0.04)] focus-within:border-[#2A65F5]/40 focus-within:ring-2 focus-within:ring-[#2A65F5]/15">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about jobs, resumes, interviews..."
                  rows={1}
                  disabled={isTyping}
                  className="max-h-24 min-h-[40px] flex-1 resize-none bg-transparent px-2 py-2 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className={cn(
                    "flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-linear-to-r from-[#2A65F5] to-[#19D7B5] text-white shadow-md shadow-[#2A65F5]/25 transition",
                    "hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40"
                  )}
                  aria-label="Send message"
                >
                  <Send className="size-4" />
                </button>
              </div>
              <p className="mt-2 text-center text-[10px] text-gray-400">
                <Sparkles className="mr-0.5 inline size-3 text-[#19D7B5]" />
                {CHAT_BRAND.footer}
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          "fixed bottom-5 right-4 z-[100] flex size-14 cursor-pointer items-center justify-center rounded-full bg-linear-to-r from-[#2A65F5] to-[#19D7B5] text-white shadow-[0_8px_30px_rgba(42,101,245,0.4)] transition sm:right-6",
          open && "ring-4 ring-[#2A65F5]/20"
        )}
        aria-label={open ? "Close CareerPilot AI chat" : "Open CareerPilot AI chat"}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="size-6" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="relative"
            >
              <MessageCircle className="size-6" />
              <span className="absolute -right-0.5 -top-0.5 flex size-3.5 items-center justify-center rounded-full bg-white text-[#2A65F5]">
                <Sparkles className="size-2.5" />
              </span>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}
