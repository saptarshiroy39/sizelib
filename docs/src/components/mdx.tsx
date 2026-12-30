import AzureBug from "@thesvg/react/azure-bug";
import ClaudeCode from "@thesvg/react/claude-code";
import Codex from "@thesvg/react/codex";
import Cursor from "@thesvg/react/cursor";
import Devin from "@thesvg/react/devin";
import Github from "@thesvg/react/github";
import GithubSponsors from "@thesvg/react/github-sponsors";
import GoogleAntigravity from "@thesvg/react/google-antigravity";
import KeepAChangelog from "@thesvg/react/keep-a-changelog";
import Kiro from "@thesvg/react/kiro";
import ModelContextProtocol from "@thesvg/react/model-context-protocol";
import OpenSourceInitiative from "@thesvg/react/open-source-initiative";
import Poetry from "@thesvg/react/poetry";
import Python from "@thesvg/react/python";
import Uv from "@thesvg/react/uv";
import VisualStudioCode from "@thesvg/react/visual-studio-code";
import Zed from "@thesvg/react/zed";
import { Card as BaseCard } from "fumadocs-ui/components/card";
import { Step, Steps } from "fumadocs-ui/components/steps";
import { TypeTable } from "fumadocs-ui/components/type-table";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import type { ComponentProps } from "react";
import { icons, source } from "@/lib/source";

function PageCard({ title, ...props }: ComponentProps<typeof BaseCard>) {
  const docs = props.href?.match(/^\/docs(\/[^#?]*)?$/);
  const slugs = docs?.[1]?.split("/").filter(Boolean) ?? [];
  const name =
    typeof title === "string" && docs
      ? source.getPage(slugs)?.data.icon
      : undefined;
  const Icon = name ? icons[name] : null;
  const label = Icon ? (
    <span className="flex items-center gap-2 [&_svg]:size-4 [&_svg]:shrink-0">
      <Icon aria-hidden="true" />
      {title}
    </span>
  ) : (
    title
  );
  return <BaseCard {...props} title={label} />;
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Card: PageCard,
    Step,
    Steps,
    TypeTable,
    AzureBug,
    ClaudeCode,
    Codex,
    Cursor,
    Devin,
    Github,
    GithubSponsors,
    GoogleAntigravity,
    KeepAChangelog,
    Kiro,
    ModelContextProtocol,
    OpenSourceInitiative,
    Poetry,
    Python,
    Uv,
    VisualStudioCode,
    Zed,
    ...components,
  } satisfies MDXComponents;
}
