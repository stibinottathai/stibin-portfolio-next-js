"use client";

import styles from "./chat-widget.module.css";
import Image from "next/image";
import AgentRobot from "./agent-robot";
import dynamic from "next/dynamic";
import { starterQuestions, chatEvents, streamType } from "@/lib/chat";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const spark =
  "M10 3Q10 12 2 12Q10 12 10 21Q10 12 18 12Q10 12 10 3ZM19 2v6m-3-3h6";
const questionIcons = [
  "M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2",
  spark,
  "M9 7V4h6v3M3 7h18v13H3ZM3 12q9 4 18 0M12 13v3",
  "m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
  "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 6l9 7 9-7",
];

function Icon({ path }: { path: string }) {
  return (
    <svg
      aria-hidden="true"
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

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
  const follow = useRef(true);
  const log = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const list = log.current;
    if (!list) return;
    if (follow.current) list.scrollTop = list.scrollHeight;
  }, [messages, open, failed, pending]);

  useEffect(() => {
    if (!open) return;
    if (window.matchMedia("(pointer: fine)").matches) input.current?.focus();
    else log.current?.focus({ preventScroll: true });
  }, [open]);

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
    follow.current = true;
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
      if (
        response.body &&
        response.headers.get("content-type")?.includes(streamType)
      ) {
        const reader = chatEvents(response.body).getReader();
        let answer = "";
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) throw new Error("Missing completion event");
            if ("delta" in value) {
              answer += value.delta;
              setMessages([...history, { role: "assistant", content: answer }]);
            } else {
              if (!answer.trim()) throw new Error("Empty answer");
              setMessages([
                ...history,
                { role: "assistant", content: answer, sources: value.sources },
              ]);
              return;
            }
          }
        } finally {
          reader.releaseLock();
        }
      }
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
        id="agent-launcher"
        ref={launcher}
        aria-label="Ask Stibin AI"
        aria-expanded={open}
        onClick={() => {
          setOpen(true);
          void import("./chat-answer").catch(() => {});
          void fetch("/api/chat", { method: "HEAD" }).catch(() => {});
        }}
        hidden={open}
        className="fixed bottom-5 right-5 z-40 cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:bottom-6 sm:right-5"
      >
        {!open && <AgentRobot />}
      </button>
      {open && (
        <section
          role="dialog"
          aria-label="Ask Stibin AI"
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
          className={styles.panel}
        >
          <header className={styles.header}>
            <Image
              src="/stibin.jpg"
              width={42}
              height={42}
              alt=""
              className="size-10 rounded-full object-cover object-top"
            />
            <div className="grow">
              <h2 className="text-base font-semibold tracking-tight">
                Ask Stibin AI
              </h2>
              <p className="text-xs text-muted">CV assistant</p>
            </div>
            {(messages.length > 0 || failed) && (
              <button
                disabled={pending}
                aria-label="New chat"
                title="New chat"
                onClick={() => {
                  setMessages([]);
                  setFailed(false);
                  setDraft("");
                  input.current?.focus();
                }}
              >
                <Icon path="M12 5v14M5 12h14" />
              </button>
            )}
            <button aria-label="Close chat" onClick={close}>
              <Icon path="M6 6l12 12M6 18L18 6" />
            </button>
          </header>
          <div
            tabIndex={-1}
            role="log"
            ref={log}
            onScroll={(e) => {
              const el = e.currentTarget;
              follow.current =
                el.scrollHeight - el.clientHeight - el.scrollTop < 48;
            }}
            className={styles.log}
          >
            {!messages.length && !failed && (
              <div className={styles.welcome}>
                <div className={styles.sky} aria-hidden="true">
                  <AgentRobot />
                </div>
                <h3>
                  Get to know <span>Stibin</span>
                </h3>
                <p>
                  Ask me about his work, skills or experience. I’ll use his CV
                  to answer.
                </p>
                {starterQuestions.map((q, i) => (
                  <button key={q} onClick={() => send(q)}>
                    <span>
                      <Icon path={questionIcons[i]} />
                    </span>
                    {q}
                    <Icon path="M6 18 18 6M7 6h11v11" />
                  </button>
                ))}
              </div>
            )}
            {messages.map((m, i) =>
              m.role === "user" ? (
                <p key={i} className={styles.user}>
                  {m.content}
                </p>
              ) : (
                <div key={i} className={styles.reply}>
                  <strong>
                    <Icon path={spark} /> Ask Stibin AI
                  </strong>
                  <Answer content={m.content} sources={m.sources} />
                </div>
              ),
            )}
            {pending && messages.at(-1)?.role === "user" && (
              <p className={styles.pending}>
                <i />
                <i />
                <i /> Checking Stibin’s CV…
              </p>
            )}
            {failed && (
              <div role="alert" className={styles.error}>
                <p>
                  I couldn’t reach the CV assistant. Your question is saved
                  below.
                </p>
                <button disabled={!draft.trim()} onClick={() => send(draft)}>
                  Try again ↗
                </button>
              </div>
            )}
          </div>
          <form
            className={styles.form}
            onSubmit={(e) => {
              e.preventDefault();
              input.current?.focus();
              void send(draft);
            }}
          >
            <input
              ref={input}
              readOnly={pending}
              value={draft}
              maxLength={2000}
              onChange={(e) => setDraft(e.target.value)}
              aria-label="Ask about Stibin"
              placeholder={
                messages.length ? "Ask a follow-up…" : "Ask about Stibin…"
              }
            />
            <button
              disabled={pending || !draft.trim()}
              aria-label="Send question"
            >
              <Icon path="M12 20V4M5 11l7-7 7 7" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
