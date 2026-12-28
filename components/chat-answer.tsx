import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Answer({
  content,
  sources,
}: {
  content: string;
  sources?: string[];
}) {
  return (
    <article className="space-y-3 [&_a]:underline [&_a]:decoration-accent [&_a]:underline-offset-4 [&_blockquote]:border-l-2 [&_blockquote]:border-accent [&_blockquote]:pl-3 [&_code]:rounded [&_code]:bg-surface-2 [&_code]:px-1 [&_code]:text-xs [&_h1]:text-lg [&_h2]:text-base [&_h1]:font-bold [&_h2]:font-bold [&_h3]:font-semibold [&_ul]:list-disc [&_ol]:list-decimal [&_li]:ml-5 [&_li]:marker:text-accent [&_pre]:overflow-auto [&_pre]:rounded-xl [&_pre]:bg-surface-2 [&_pre]:p-3 [&_th]:bg-surface-2 [&_td]:border [&_td]:border-(--border) [&_td]:p-2 [&_th]:p-2">
      <Markdown
        remarkPlugins={[remarkGfm]}
        skipHtml
        components={{
          img: () => null,
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {children}
            </a>
          ),
          table: ({ children }) => (
            <div className="overflow-auto">
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {content}
      </Markdown>
      {!!sources?.length && (
        <footer className="border-t border-(--border) pt-2 text-xs text-muted">
          <strong>Sources</strong>
          {sources.map((source, i) => (
            <p key={i} className="mt-1">
              {i + 1}. {source}
            </p>
          ))}
        </footer>
      )}
    </article>
  );
}
