import {
  IconBook,
  IconBox,
  IconClock,
  IconDownload,
  IconFileText,
  IconGauge,
  IconHistory,
  IconLayoutGrid,
  IconMcp,
  IconRuler3,
  IconRun,
  IconUser,
  IconWaveSine,
} from "@tabler/icons-react";
import { asMarkdown, md } from "fumadocs-core/server";
import { llms, loader } from "fumadocs-core/source";
import { metaSchema, pageSchema } from "fumadocs-core/source/schema";
import { defineDocs } from "fumadocs-mdx/macro";
import {
  createElement,
  isValidElement,
  type ComponentType,
  type ReactNode,
} from "react";
import { docsRoute } from "./shared";

const docs = defineDocs({
  dir: "content/docs",
  docs: {
    schema: pageSchema,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

export const icons: Record<string, ComponentType<{ className?: string }>> = {
  Book: IconBook,
  LayoutGrid: IconLayoutGrid,
  Download: IconDownload,
  Ruler3: IconRuler3,
  Run: IconRun,
  Clock: IconClock,
  WaveSine: IconWaveSine,
  Gauge: IconGauge,
  FileText: IconFileText,
  User: IconUser,
  History: IconHistory,
  Box: IconBox,
  Mcp: IconMcp,
};

export const source = loader({
  baseUrl: docsRoute,
  source: docs.toFumadocsSource(),
  icon(icon) {
    if (!icon || !(icon in icons)) return undefined;
    return createElement(icons[icon], { className: "size-4" });
  },
  plugins: [
    {
      name: "inline-code-title",
      transformPageTree: {
        file(node) {
          if (typeof node.name !== "string") return node;
          const match = node.name.match(/^([a-z_]+(?:\(\))?)( - .+)$/);
          if (!match) return node;
          node.name = createElement(
            "span",
            null,
            createElement(
              "code",
              {
                className:
                  "rounded-md border border-current/15 bg-current/5 px-1 py-px font-mono text-[0.85em]",
              },
              match[1],
            ),
            match[2],
          );
          return node;
        },
      },
    },
  ],
});

function plainText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(plainText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return plainText(node.props.children);
  }
  return "";
}

const markdownComponents = {
  Cards: ({ children }: { children?: ReactNode }) =>
    asMarkdown()
      ? md`${children}`.then((text) => `\n${text.trim()}\n\n`)
      : null,
  Card: ({
    title,
    href,
    description,
  }: {
    title?: ReactNode;
    href?: string;
    description?: ReactNode;
  }) => {
    if (!asMarkdown()) return null;
    const label = plainText(title).trim();
    const desc = plainText(description).trim();
    const link = href ? `[${label}](${href})` : `**${label}**`;
    return desc ? `- ${link}: ${desc}\n` : `- ${link}\n`;
  },
  Callout: ({ title, children }: { title?: string; children?: ReactNode }) =>
    asMarkdown()
      ? md`${children}`.then((text) => {
          const lines = text
            .trim()
            .split("\n")
            .map((line) => `> ${line}`);
          return `${title ? `> **${title}**\n` : ""}${lines.join("\n")}\n\n`;
        })
      : null,
};

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText("processed", { components: markdownComponents })}`,
});
