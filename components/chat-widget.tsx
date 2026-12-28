"use client";

import dynamic from "next/dynamic";
import { starterQuestions } from "@/lib/chat";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const Answer = dynamic(() => import("./chat-answer"));
type Message = {
  role: "user" | "assistant";
  content: string;
  sources?: string[];
};

export default function ChatWidget() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, open, failed]);

  function close() {
    setOpen(false);
    requestAnimationFrame(() => launcher.current?.focus());
  }

  async function send(question: string) {
    if (!question.trim() || pending) return;
    const history: Message[] = [
      ...messages,
      { role: "user", content: question.trim() },
    ];
    setMessages(history);
    setPending(true);
    setFailed(false);
    setDraft("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.slice(-21).map(({ role, content }) => ({
            role,
            content: content.slice(0, 16000),
          })),
        }),
      });
      if (!response.ok) throw new Error();
      const { answer, sources } = await response.json();
      setMessages([
        ...history,
        { role: "assistant", content: answer, sources },
      ]);
    } catch {
      setMessages(messages);
      setDraft(question);
      setFailed(true);
    } finally {
      setPending(false);
    }
  }

  if (path.startsWith("/admin")) return null;
  return (
    <>
      <button
        ref={launcher}
        aria-label="Open DocuAgent chat"
        aria-expanded={open}
        onClick={() => {
          setOpen(true);
          void import("./chat-answer").catch(() => {});
          void fetch("/api/chat", { method: "HEAD" }).catch(() => {});
        }}
        hidden={open}
        className="fixed bottom-5 right-5 z-40 flex h-12 cursor-pointer items-center gap-2 rounded-full bg-linear-to-br from-cyan-300 to-indigo-400 pl-3 pr-4 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:scale-105 sm:right-6 sm:bottom-6 sm:h-13"
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="6" width="18" height="15" rx="6" />
          <path
            d="M12 6V3M10 3h4M1 12v3m22-3v3M8 11v2m8-2v2m-6 3q2 1.5 4 0"
            strokeLinecap="round"
          />
        </svg>
        Ask AI
      </button>
      {open && (
        <section
          role="dialog"
          aria-label="DocuAgent AI"
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
          className="fixed bottom-3 right-3 z-[60] flex h-[min(36rem,calc(100dvh-1.5rem))] w-[min(25rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-3xl border border-(--border) bg-surface text-sm text-foreground shadow-2xl sm:bottom-6 sm:right-6 sm:max-h-[calc(100dvh-3rem)]"
        >
          <header className="flex items-center gap-3 border-b border-(--border) bg-linear-to-r from-cyan-400/10 to-indigo-400/10 p-4">
            <span aria-hidden="true" className="text-2xl text-accent">
              ✦
            </span>
            <h2 className="grow text-base font-semibold">DocuAgent AI</h2>
            {messages.length > 0 && (
              <button
                disabled={pending}
                className="cursor-pointer text-muted hover:text-foreground disabled:opacity-40"
                onClick={() => {
                  setMessages([]);
                  setFailed(false);
                  setDraft("");
                  input.current?.focus();
                }}
              >
                New chat
              </button>
            )}
            <button
              aria-label="Close chat"
              className="size-8 cursor-pointer rounded-full text-2xl hover:bg-surface"
              onClick={close}
            >
              ×
            </button>
          </header>
          <div
            role="log"
            ref={log}
            className="grow space-y-4 overflow-y-auto overscroll-contain p-5 leading-relaxed [overflow-wrap:anywhere]"
          >
            <p>
              Hi! I’m DocuAgent. Ask me a question and I’ll look through the
              documents for an answer.
            </p>
            {!messages.length &&
              !failed &&
              starterQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="block cursor-pointer rounded-2xl border border-accent/40 px-3 py-2 text-left hover:bg-accent/10"
                >
                  {q}
                </button>
              ))}
            {messages.map((m, i) =>
              m.role === "user" ? (
                <p
                  key={i}
                  className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-cyan-300 px-4 py-2 text-slate-950"
                >
                  {m.content}
                </p>
              ) : (
                <Answer key={i} content={m.content} sources={m.sources} />
              ),
            )}
            {pending && (
              <p className="text-muted motion-safe:animate-pulse">
                Checking documents…
              </p>
            )}
            {failed && (
              <p role="alert" className="text-rose-700 dark:text-rose-300">
                Couldn’t get a reply. Your question is back in the box. Please
                try again shortly.
              </p>
            )}
          </div>
          <form
            className="m-3 flex items-center gap-2 rounded-2xl border border-(--border) bg-surface-2 p-2 focus-within:border-accent"
            onSubmit={(e) => {
              e.preventDefault();
              input.current?.focus();
              void send(draft);
            }}
          >
            <input
              autoFocus
              ref={input}
              readOnly={pending}
              value={draft}
              maxLength={2000}
              onChange={(e) => setDraft(e.target.value)}
              aria-label="Ask a question"
              placeholder="Ask a question…"
              className="min-w-0 grow px-2 text-base outline-none"
            />
            <button
              disabled={pending || !draft.trim()}
              aria-label="Send question"
              className="size-10 cursor-pointer rounded-xl bg-cyan-300 text-xl text-slate-950 disabled:opacity-40"
            >
              ↑
            </button>
          </form>
        </section>
      )}
    </>
  );
}
