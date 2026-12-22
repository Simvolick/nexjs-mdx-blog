import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { BreakEven } from "@/components/break-even";
import { Bars, Figure, KeyPoints, Plug, Pull } from "@/components/story-blocks";

export function useMDXComponents(): MDXComponents {
  return {
    a: ({ href = "", children }) =>
      href.startsWith("/") ? <Link href={href}>{children}</Link> : <a href={href}>{children}</a>,
    table: (props) => <div className="table" tabIndex={0} role="group" aria-label="Table"><table {...props} /></div>,
    Bars, BreakEven, Figure, KeyPoints, Plug, Pull,
  };
}
