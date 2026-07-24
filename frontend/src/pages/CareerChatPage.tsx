import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import ReactMarkdown from "react-markdown";
import { Copy, RotateCw, Send, Trash2, MessagesSquare } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { EmptyState } from "@/components/common/EmptyState";
import { useStreamingChat } from "@/hooks/useStreamingChat";
import { chatApi } from "@/lib/api/chatApi";
import { cn } from "@/lib/utils";

interface ChatFormValues {
  message: string;
}

export function CareerChatPage() {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const { messages, sendMessage, isStreaming, error, clearChat } = useStreamingChat(sessionId);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { register, handleSubmit, reset } = useForm<ChatFormValues>();

  useEffect(() => {
    // Lazily create a session on first visit so the chat is ready to use immediately.
    chatApi
      .createSession()
      .then(({ data }) => setSessionId(data.id))
      .catch(() => setSessionId(null));
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const onSubmit = handleSubmit(async ({ message }) => {
    reset();
    await sendMessage(message);
  });

  const handleCopy = (content: string) => navigator.clipboard.writeText(content);

  return (
    <PageContainer
      title="Career chat"
      description="Ask anything about your resume, interview prep, or career path — the conversation remembers context as you go."
      action={
        messages.length > 0 && (
          <button
            onClick={clearChat}
            className="inline-flex items-center gap-1.5 rounded-chip border border-line px-3 py-1.5 text-sm text-ink-soft transition hover:border-ink hover:text-ink dark:border-line-dark dark:text-paper/70"
          >
            <Trash2 size={14} />
            Clear chat
          </button>
        )
      }
      className="max-w-3xl"
    >
      <div className="flex h-[65vh] flex-col rounded-card border border-line bg-white shadow-card dark:border-line-dark dark:bg-surface-dark-soft">
        <div ref={scrollRef} className="flex-1 space-y-5 overflow-y-auto p-6">
          {messages.length === 0 ? (
            <EmptyState
              icon={MessagesSquare}
              title="Start the conversation"
              description='Try: "What should I highlight for a product manager role with 3 years of experience?"'
              className="border-none py-6"
            />
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}
              >
                <div
                  className={cn(
                    "group max-w-[85%] rounded-2xl px-4 py-2.5 text-sm",
                    message.role === "user"
                      ? "bg-brand text-paper"
                      : "bg-paper-soft text-ink dark:bg-surface-dark dark:text-paper"
                  )}
                >
                  {message.role === "assistant" ? (
                    <div className="prose prose-sm max-w-none dark:prose-invert prose-p:my-1.5">
                      <ReactMarkdown>{message.content || "…"}</ReactMarkdown>
                    </div>
                  ) : (
                    message.content
                  )}
                  {message.role === "assistant" && message.content && (
                    <button
                      onClick={() => handleCopy(message.content)}
                      className="mt-1.5 flex items-center gap-1 text-xs text-ink-faint opacity-0 transition group-hover:opacity-100"
                    >
                      <Copy size={12} />
                      Copy
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
          {isStreaming && (
            <div className="flex items-center gap-1.5 pl-1 text-ink-faint">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-faint [animation-delay:-0.2s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-faint" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-faint [animation-delay:0.2s]" />
            </div>
          )}
        </div>

        {error && (
          <div className="flex items-center justify-between border-t border-line px-6 py-2 text-xs text-weakness dark:border-line-dark">
            {error}
            <button onClick={() => sendMessage(messages.at(-2)?.content ?? "")} className="flex items-center gap-1">
              <RotateCw size={12} /> Retry
            </button>
          </div>
        )}

        <form onSubmit={onSubmit} className="flex items-center gap-3 border-t border-line p-4 dark:border-line-dark">
          <input
            {...register("message", { required: true })}
            placeholder={sessionId ? "Ask about your career…" : "Connecting…"}
            disabled={!sessionId || isStreaming}
            autoComplete="off"
            className="flex-1 rounded-chip border border-line bg-paper px-4 py-2.5 text-sm text-ink outline-none transition focus:border-brand disabled:opacity-60 dark:border-line-dark dark:bg-surface-dark dark:text-paper"
          />
          <button
            type="submit"
            disabled={!sessionId || isStreaming}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-paper transition hover:bg-brand-hover disabled:opacity-60"
            aria-label="Send message"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </PageContainer>
  );
}
