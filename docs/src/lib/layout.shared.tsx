import Github from "@thesvg/react/github";
import Markdown from "@thesvg/react/markdown";
import ModelContextProtocol from "@thesvg/react/model-context-protocol";
import Python from "@thesvg/react/python";
import type { BaseLayoutProps, LinkItemType } from "fumadocs-ui/layouts/shared";
import Image from "next/image";
import type { ReactNode } from "react";
import { appName, appVersion, pypiUrl, repoUrl } from "./shared";

function navLinkLabel(icon: ReactNode, label: string, className?: string) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 [&_svg]:size-4${className ? ` ${className}` : ""}`}
    >
      {icon}
      <span>{label}</span>
    </span>
  );
}

export const pypiIconLink: LinkItemType = {
  type: "icon",
  url: pypiUrl,
  label: "PyPI",
  text: "PyPI",
  icon: <Python variant="mono" aria-hidden="true" className="size-4.5" />,
  external: true,
};

export const githubIconLink: LinkItemType = {
  type: "icon",
  url: repoUrl,
  label: "GitHub",
  text: "GitHub",
  icon: <Github variant="mono" aria-hidden="true" className="size-4.5" />,
  external: true,
};

export function baseOptions({ showVersion = true } = {}): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="inline-flex items-center gap-2 font-mono text-sm font-bold tracking-wide">
          <Image
            src="/logo.png"
            alt={`${appName} Logo`}
            width={22}
            height={22}
            className="object-contain"
          />
          <span>{appName.toUpperCase()}</span>
          {showVersion && (
            <span className="rounded-md bg-fd-primary/10 px-1.5 py-0.5 text-[11px] font-medium tracking-normal text-fd-primary">
              {appVersion}
            </span>
          )}
        </span>
      ),
      url: "/",
    },
    links: [
      {
        text: navLinkLabel(
          <ModelContextProtocol variant="mono" aria-hidden="true" />,
          "MCP",
        ),
        url: "/docs/mcp",
        on: "nav",
      },
      {
        text: navLinkLabel(
          <Markdown variant="mono" aria-hidden="true" />,
          "LLMs.txt",
        ),
        url: "/llms.txt",
        external: true,
      },
      {
        text: navLinkLabel(
          <Python variant="mono" aria-hidden="true" />,
          "PyPI",
        ),
        url: pypiUrl,
        external: true,
      },
      {
        text: navLinkLabel(
          <Github variant="mono" aria-hidden="true" />,
          "GitHub",
          "lg:me-2",
        ),
        url: repoUrl,
        external: true,
      },
    ],
  };
}
