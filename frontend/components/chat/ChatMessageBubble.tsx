"use client";

import ReactMarkdown from "react-markdown";
import { Bot, User } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ChatMessage } from "./types";

type ChatMessageBubbleProps = {
  message: ChatMessage;
};

export function ChatMessageBubble({ message }: ChatMessageBubbleProps) {
  const isAssistant = message.role === "assistant";

  return (
    <div
      className={cn(
        "flex gap-2.5",
        isAssistant ? "justify-start" : "justify-end"
      )}
    >
      {isAssistant && (
        <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#2A65F5] to-[#19D7B5] text-white shadow-sm">
          <Bot className="size-4" />
        </div>
      )}

      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed",
          isAssistant
            ? "rounded-tl-md border border-gray-200/90 bg-white text-gray-700 shadow-[0_2px_10px_rgba(15,23,42,0.07)]"
            : "rounded-tr-md bg-linear-to-r from-[#2A65F5] to-[#2563EB] text-white shadow-[0_2px_10px_rgba(42,101,245,0.22)]"
        )}
      >
        {isAssistant ? (
          <div className="prose prose-sm max-w-none prose-p:my-1.5 prose-strong:font-semibold prose-strong:text-gray-900 prose-ul:my-2 prose-li:my-0.5 prose-li:text-gray-600">
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </div>
        ) : (
          <p className="whitespace-pre-wrap">{message.content}</p>
        )}
      </div>

      {!isAssistant && (
        <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-[#2A65F5]">
          <User className="size-4" />
        </div>
      )}
    </div>
  );
}
