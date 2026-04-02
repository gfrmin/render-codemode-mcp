#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createServer } from "./server.js";

const apiKey = process.env.RENDER_API_KEY;

if (!apiKey) {
  console.error("Error: RENDER_API_KEY environment variable is required.");
  console.error("Set it to your Render API key (starts with 'rnd_').");
  process.exit(1);
}

const server = createServer(apiKey);
const transport = new StdioServerTransport();

await server.connect(transport);
