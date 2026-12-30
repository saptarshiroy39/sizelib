import Poetry from "@thesvg/react/poetry";
import Python from "@thesvg/react/python";
import Uv from "@thesvg/react/uv";
import {
  CodeBlockTab,
  CodeBlockTabs,
  CodeBlockTabsList,
  CodeBlockTabsTrigger,
} from "fumadocs-ui/components/codeblock";
import { ServerCodeBlock } from "fumadocs-ui/components/codeblock.rsc";
import { gitConfig } from "@/lib/shared";

const managers = [
  {
    value: "uv",
    label: "uv",
    icon: <Uv aria-hidden="true" />,
    command: `uv add ${gitConfig.repo}`,
  },
  {
    value: "pip",
    label: "pip",
    icon: <Python aria-hidden="true" />,
    command: `pip install ${gitConfig.repo}`,
  },
  {
    value: "poetry",
    label: "poetry",
    icon: <Poetry aria-hidden="true" />,
    command: `poetry add ${gitConfig.repo}`,
  },
];

export function InstallTabs() {
  return (
    <CodeBlockTabs
      groupId="package-manager"
      defaultValue="uv"
      persist
      className="my-0"
    >
      <CodeBlockTabsList>
        {managers.map(({ value, label, icon }) => (
          <CodeBlockTabsTrigger key={value} value={value}>
            {icon}
            <span>{label}</span>
          </CodeBlockTabsTrigger>
        ))}
      </CodeBlockTabsList>
      {managers.map(({ value, command }) => (
        <CodeBlockTab
          key={value}
          value={value}
          className="[&>figure>div:first-child]:top-1/2 [&>figure>div:first-child]:right-2.5 [&>figure>div:first-child]:-translate-y-1/2"
        >
          <ServerCodeBlock lang="bash" code={command} />
        </CodeBlockTab>
      ))}
    </CodeBlockTabs>
  );
}
