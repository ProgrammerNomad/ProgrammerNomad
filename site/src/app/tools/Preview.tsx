import Markdown from "react-markdown";
import gfm from "remark-gfm";
export default function Preview({ source }: { source: string }) {
  return (
    <Markdown
      skipHtml
      remarkPlugins={[gfm]}
      components={{
        img: ({ alt }) => <em>[Image: {alt}]</em>,
        a: ({ children }) => <u>{children}</u>,
        h1: ({ children }) => <h2>{children}</h2>,
      }}
    >
      {source}
    </Markdown>
  );
}
