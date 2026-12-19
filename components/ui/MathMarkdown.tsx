"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { normalizeMathText } from "@/lib/math-text";

export default function MathMarkdown({
  content,
  enableMath = true,
  className = "",
}: {
  content: string;
  enableMath?: boolean;
  className?: string;
}) {
  const text = enableMath ? normalizeMathText(content) : content;
  return (
    <div className={`math-markdown ${className}`.trim()}>
      <ReactMarkdown
        remarkPlugins={enableMath ? [remarkGfm, remarkMath] : [remarkGfm]}
        rehypePlugins={enableMath ? [[rehypeKatex, { throwOnError: false, strict: false }]] : []}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}
