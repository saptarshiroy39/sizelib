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
import { llms, loader } from "fumadocs-core/source";
import { metaSchema, pageSchema } from "fumadocs-core/source/schema";
import { defineDocs } from "fumadocs-mdx/macro";
import { createElement, type ComponentType } from "react";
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

const icons: Record<string, ComponentType<{ className?: string }>> = {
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
});

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText("processed")}`,
});
