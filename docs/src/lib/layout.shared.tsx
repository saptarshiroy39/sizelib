import Github from "@thesvg/react/github";
import ModelContextProtocol from "@thesvg/react/model-context-protocol";
import Python from "@thesvg/react/python";
import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import Image from "next/image";
import type { ReactNode } from "react";
import pkg from "../../package.json";
import { appName, gitConfig, pypiUrl } from "./shared";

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

export function baseOptions(): BaseLayoutProps {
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
          <span className="rounded-md bg-fd-primary/10 px-1.5 py-0.5 text-[11px] font-medium tracking-normal text-fd-primary">
            v{pkg.version}
          </span>
        </span>
      ),
      url: "/overview",
    },
    links: [
      {
        text: navLinkLabel(
          <ModelContextProtocol variant="mono" aria-hidden="true" />,
          "MCP",
        ),
        url: "/mcp",
        on: "nav",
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
        url: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
        external: true,
      },
    ],
  };
}
