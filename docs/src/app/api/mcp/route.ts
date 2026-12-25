import { createMcpHandler, McpServer } from "@modelcontextprotocol/server";
import { registerSearchTool, registerSourceTools } from "fumadocs-core/mcp";
import { createFromSource } from "fumadocs-core/search/server";
import pkg from "../../../../package.json";
import { appName } from "@/lib/shared";
import { docsLlms, source } from "@/lib/source";

const search = createFromSource(source);

const handler = createMcpHandler(() => {
  const mcp = new McpServer(
    {
      name: `${appName.toLowerCase()}-docs`,
      version: pkg.version,
    },
    {
      capabilities: {
        tools: { listChanged: false },
      },
    },
  );

  registerSourceTools(mcp, source, docsLlms);
  registerSearchTool(mcp, search);

  return mcp;
});

async function handle(request: Request) {
  return handler.fetch(request);
}

export { handle as DELETE, handle as GET, handle as POST };
