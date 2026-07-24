import { useCallback, useRef, useState } from "react";
import { chatApi } from "@/lib/api/chatApi";
import type { ChatMessage } from "@/types/chat";

let localIdCounter = 0;
const nextLocalId = () => `local-${Date.now()}-${localIdCounter++}`;

export function useStreamingChat(sessionId: string | null) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const streamingMessageId = useRef<string | null>(null);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!sessionId || !content.trim()) return;
      setError(null);

      const userMessage: ChatMessage = {
        id: nextLocalId(),
        role: "user",
        content,
        created_at: new Date().toISOString(),
      };

      const assistantMessageId = nextLocalId();
      streamingMessageId.current = assistantMessageId;

      const assistantMessage: ChatMessage = {
        id: assistantMessageId,
        role: "assistant",
        content: "",
        created_at: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, userMessage, assistantMessage]);
      setIsStreaming(true);

      await chatApi.streamMessage(
        sessionId,
        content,
        (token) => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMessageId ? { ...m, content: m.content + token } : m
            )
          );
        },
        () => setIsStreaming(false),
        (message) => {
          setIsStreaming(false);
          setError(message);
        }
      );
    },
    [sessionId]
  );

  const clearChat = useCallback(() => setMessages([]), []);

  return { messages, setMessages, sendMessage, isStreaming, error, clearChat };
}
