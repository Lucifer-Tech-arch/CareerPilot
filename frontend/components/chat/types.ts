export type ChatRole = "assistant" | "user";

export type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: Date;
};

export type QuickPrompt = {
  id: string;
  label: string;
  message: string;
  emoji: string;
};
