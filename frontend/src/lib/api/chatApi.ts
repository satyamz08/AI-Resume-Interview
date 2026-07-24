import { api, TOKEN_STORAGE_KEY } from "@/lib/axios";
import type { ChatMessage, ChatSession } from "@/types/chat";

export const chatApi = {
  listSessions: () => api.get<ChatSession[]>("/chat/sessions"),
  listMessages: (sessionId: string) => api.get<ChatMessage[]>(`/chat/sessions/${sessionId}/messages`),
  createSession: () => api.post<ChatSession>("/chat/sessions"),
  deleteSession: (sessionId: string) => api.delete(`/chat/sessions/${sessionId}`),

  /**
   * Streams an assistant reply token-by-token via Server-Sent Events.
   * Uses fetch directly (not axios) since axios doesn't natively expose
   * a ReadableStream reader for progressive rendering.
   *
   * onToken is called for every chunk as it arrives; onDone fires once
   * the stream closes so the caller can persist the final message.
   */
  async streamMessage(
    sessionId: string,
    content: string,
    onToken: (chunk: string) => void,
    onDone: () => void,
    onError: (message: string) => void
  ): Promise<void> {
    const token = sessionStorage.getItem(TOKEN_STORAGE_KEY);

    try {
      const response = await fetch(`/api/chat/sessions/${sessionId}/stream`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ content }),
      });

      if (!response.ok || !response.body) {
        onError(`Request failed with status ${response.status}`);
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        // SSE frames are separated by blank lines; each data line carries a token.
        for (const line of chunk.split("\n")) {
          if (line.startsWith("data:")) {
            onToken(line.slice(5).trimStart());
          }
        }
      }

      onDone();
    } catch {
      onError("Connection to the AI service was interrupted.");
    }
  },
};
