import { starterQuestions, chatEvents, streamType } from "@/lib/chat";

const api = "https://docuagent-api-1m4m.onrender.com/api";
const starters = new Map<
  string,
  {
    expires: number;
    reply: { answer: string; sources: string[] };
  }
>();
let lastWarmup = 0;

export async function HEAD() {
  if (Date.now() - lastWarmup > 300000) {
    lastWarmup = Date.now();
    try {
      const health = await fetch(api + "/health", {
        cache: "no-store",
        signal: AbortSignal.timeout(60000),
      });
      await health.body?.cancel();
      if (!health.ok) lastWarmup = 0;
    } catch {
      lastWarmup = 0;
    }
  }
  return new Response(null, { status: 204 });
}

const unavailable = () =>
  Response.json({ error: "Chat is temporarily unavailable." }, { status: 503 });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (
    origin &&
    (!URL.canParse(origin) ||
      new URL(origin).host !== request.headers.get("host"))
  ) {
    return new Response(null, { status: 403 });
  }
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return new Response(null, { status: 415 });
  }
  const body = await request.json().catch(() => null);
  const history = body?.messages;
  if (
    !Array.isArray(history) ||
    history.length > 21 ||
    history.length % 2 !== 1 ||
    history.some(
      (m, i) =>
        m?.role !== (i % 2 ? "assistant" : "user") ||
        typeof m.content !== "string" ||
        !m.content.trim() ||
        m.content.length > (i % 2 ? 16000 : 2000),
    )
  ) {
    return new Response(null, { status: 400 });
  }

  const key = process.env.DOCUAGENT_API_KEY;
  if (!key) return unavailable();
  const messages = history.map(({ role, content }) => ({ role, content }));
  const starter =
    messages.length === 1 && starterQuestions.includes(messages[0].content)
      ? messages[0].content
      : null;
  const cached = starter && starters.get(starter);
  if (cached && cached.expires > Date.now()) return Response.json(cached.reply);
  try {
    const response = await fetch(api + "/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-API-Key": key },
      body: JSON.stringify({ messages, cv_stream: true }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(120000)]),
    });
    if (!response.ok) return unavailable();
    if (
      response.body &&
      response.headers.get("content-type")?.includes(streamType)
    ) {
      let answer = "";
      const stream = chatEvents(response.body)
        .pipeThrough(
          new TransformStream({
            transform(event, controller) {
              if ("delta" in event) answer += event.delta;
              else if (starter && answer.trim()) {
                starters.set(starter, {
                  reply: { answer, sources: event.sources },
                  expires: Date.now() + 300000,
                });
              }
              controller.enqueue(JSON.stringify(event) + "\n");
            },
          }),
        )
        .pipeThrough(new TextEncoderStream());
      return new Response(stream, {
        headers: {
          "Content-Type": streamType,
          "Cache-Control": "no-store, no-transform",
          "X-Accel-Buffering": "no",
        },
      });
    }
    const { answer, sources } = await response.json();
    if (typeof answer !== "string" || !answer.trim()) return unavailable();
    const reply = {
      answer,
      sources: Array.isArray(sources)
        ? sources.filter((s) => typeof s === "string")
        : [],
    };
    if (starter) starters.set(starter, { reply, expires: Date.now() + 300000 });
    return Response.json(reply);
  } catch {
    return unavailable();
  }
}
