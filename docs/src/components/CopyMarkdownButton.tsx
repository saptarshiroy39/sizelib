"use client";

import { IconCheck, IconCopy } from "@tabler/icons-react";
import { buttonVariants } from "fumadocs-ui/components/ui/button";
import { useCopyButton } from "fumadocs-ui/utils/use-copy-button";

export function CopyMarkdownButton({ markdown }: { markdown: string }) {
  const [checked, onClick] = useCopyButton(() =>
    navigator.clipboard.writeText(markdown),
  );

  return (
    <button
      type="button"
      aria-live="polite"
      onClick={onClick}
      className={buttonVariants({
        variant: "secondary",
        size: "sm",
        className: "gap-2 [&_svg]:size-3.5 [&_svg]:text-fd-muted-foreground",
      })}
    >
      {checked ? <IconCheck /> : <IconCopy />}
      {checked ? "Copied Markdown" : "Copy Markdown"}
    </button>
  );
}
