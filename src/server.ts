import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import {
  executeToolName,
  executeToolDescription,
  handleExecute,
} from "./tools/execute.js";
import {
  searchToolName,
  searchToolDescription,
  handleSearch,
} from "./tools/search.js";
import {
  RENDER_TYPE_DEFINITIONS,
  RENDER_EXAMPLES,
} from "./resources/type-definitions.js";
import type { SandboxConfig } from "./sandbox/context.js";

export const createServer = (apiKey: string): McpServer => {
  const server = new McpServer({
    name: "render-mcp",
    version: "0.1.0",
  });

  const sandboxConfig: SandboxConfig = { apiKey };

  // ─── Tools ─────────────────────────────────────────

  server.tool(
    executeToolName,
    executeToolDescription,
    { code: z.string().describe("TypeScript code to execute with the `render` client in scope") },
    async ({ code }) => ({
      content: [{ type: "text", text: await handleExecute({ code }, sandboxConfig) }],
    }),
  );

  server.tool(
    searchToolName,
    searchToolDescription,
    { query: z.string().describe("Search keywords like 'deploy', 'postgres connection', 'scale'") },
    async ({ query }) => ({
      content: [{ type: "text", text: handleSearch({ query }) }],
    }),
  );

  // ─── Resources ─────────────────────────────────────

  server.resource(
    "type-definitions",
    "render://types",
    {
      description:
        "Complete TypeScript type definitions for the `render` client. Read this to understand the API before writing code.",
      mimeType: "text/plain",
    },
    async () => ({
      contents: [
        {
          uri: "render://types",
          text: RENDER_TYPE_DEFINITIONS,
          mimeType: "text/plain",
        },
      ],
    }),
  );

  server.resource(
    "examples",
    "render://examples",
    {
      description:
        "Example TypeScript code snippets for common Render API operations.",
      mimeType: "text/markdown",
    },
    async () => ({
      contents: [
        {
          uri: "render://examples",
          text: RENDER_EXAMPLES,
          mimeType: "text/markdown",
        },
      ],
    }),
  );

  return server;
};
