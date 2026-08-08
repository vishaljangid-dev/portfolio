import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import type { ComponentProps } from "react";

const components = {
  h2: (props: ComponentProps<"h2">) => (
    <h2 className="mt-10 text-xl font-semibold tracking-tight sm:text-2xl" {...props} />
  ),
  h3: (props: ComponentProps<"h3">) => (
    <h3 className="mt-8 text-lg font-semibold tracking-tight" {...props} />
  ),
  p: (props: ComponentProps<"p">) => (
    <p className="mt-4 leading-relaxed text-foreground/90" {...props} />
  ),
  ul: (props: ComponentProps<"ul">) => (
    <ul className="mt-4 list-disc space-y-2 pl-5 text-foreground/90 marker:text-accent" {...props} />
  ),
  ol: (props: ComponentProps<"ol">) => (
    <ol className="mt-4 list-decimal space-y-2 pl-5 text-foreground/90 marker:text-muted" {...props} />
  ),
  li: (props: ComponentProps<"li">) => <li className="leading-relaxed" {...props} />,
  a: ({ href = "#", ...props }: ComponentProps<"a">) => (
    <Link href={href} className="text-accent underline underline-offset-4 hover:opacity-80" {...props} />
  ),
  blockquote: (props: ComponentProps<"blockquote">) => (
    <blockquote className="mt-6 border-l-2 border-accent pl-4 italic text-muted" {...props} />
  ),
  code: (props: ComponentProps<"code">) => (
    <code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-[0.85em]" {...props} />
  ),
  pre: (props: ComponentProps<"pre">) => (
    <pre className="mt-6 overflow-x-auto rounded-lg border border-border bg-subtle p-4 font-mono text-sm [&_code]:bg-transparent [&_code]:p-0" {...props} />
  ),
  hr: (props: ComponentProps<"hr">) => <hr className="my-10 border-border" {...props} />,
};

export function Mdx({ source }: { source: string }) {
  return (
    <div className="text-[15px]">
      <MDXRemote source={source} components={components} />
    </div>
  );
}
