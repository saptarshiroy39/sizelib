import {
  IconBrandGithub,
  IconBrandPython,
  IconCircleDot,
  IconHeart,
  IconMcp,
} from "@tabler/icons-react";
import AntigravityGoogle from "@thesvg/react/antigravity-google";
import ClaudeCode from "@thesvg/react/claude-code";
import CodexOpenai from "@thesvg/react/codex-openai";
import Cursor from "@thesvg/react/cursor";
import Devin from "@thesvg/react/devin";
import Poetry from "@thesvg/react/poetry";
import Python from "@thesvg/react/python";
import Uv from "@thesvg/react/uv";
import VisualStudioCode from "@thesvg/react/visual-studio-code";
import { Step, Steps } from "fumadocs-ui/components/steps";
import { TypeTable } from "fumadocs-ui/components/type-table";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Step,
    Steps,
    TypeTable,
    AntigravityGoogle,
    ClaudeCode,
    CodexOpenai,
    Cursor,
    Devin,
    Poetry,
    Python,
    Uv,
    VisualStudioCode,
    IconBrandGithub,
    IconBrandPython,
    IconCircleDot,
    IconHeart,
    IconMcp,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
