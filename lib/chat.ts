export const starterQuestions = [
  "Who is Stibin Augustine?",
  "What AI projects has Stibin built?",
  "Where has Stibin worked?",
  "Which technologies does Stibin use?",
  "How can I contact Stibin?",
];

export const streamType = "application/x-ndjson";
type ChatEvent = { delta: string } | { done: true; sources: string[] };

// A network chunk can split a UTF-8 character or contain several events.
export function chatEvents(body: ReadableStream<Uint8Array>) {
  let buffer = "";
  const decoder = new TextDecoder();
  return body.pipeThrough(
    new TransformStream<Uint8Array, ChatEvent>({
      transform(chunk, controller) {
        const lines = (buffer + decoder.decode(chunk, { stream: true })).split(
          "\n",
        );
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          const event = JSON.parse(line);
          if (event.error) throw new Error("Stream interrupted");
          if (typeof event.delta === "string") {
            controller.enqueue({ delta: event.delta });
          } else if (event.done === true && Array.isArray(event.sources)) {
            controller.enqueue({
              done: true,
              sources: event.sources.filter(
                (s: unknown) => typeof s === "string",
              ),
            });
          }
        }
      },
    }),
  );
}
