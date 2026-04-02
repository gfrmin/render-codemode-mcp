import { z } from "zod";
import { executeInSandbox, formatExecutionResult, type SandboxConfig } from "../sandbox/context.js";

export const executeToolName = "execute_typescript";

export const executeToolDescription = `Execute TypeScript code with a typed Render API client available as \`render\`.

The \`render\` object provides access to all Render API operations:
- render.services.list/get/create/update/delete/suspend/resume/restart/scale
- render.deploys.list/get/trigger/cancel/rollback
- render.postgres.list/get/create/update/delete/connectionInfo/suspend/resume
- render.keyValue.list/get/create/update/delete/connectionInfo
- render.disks.list/get/create/update/delete/listSnapshots
- render.blueprints.list/get/update/delete/validate/listSyncs
- render.projects.list/get/create/update/delete + environment operations
- render.customDomains.list/get/add/delete/verify
- render.envVars.list/get/update/set/delete
- render.secretFiles.list/get/update/set/delete
- render.jobs.list/get/create/cancel
- render.cronJobs.trigger/cancel
- render.logs.query
- render.metrics.get
- render.notifications, render.webhooks, render.users, render.workspaces
- render.auditLogs, render.registryCredentials
- render.request(method, path, options) — escape hatch for any endpoint

Use console.log() to output results. Top-level await is supported.
The code runs in a sandboxed environment with a 30-second timeout.`;

export const executeToolSchema = z.object({
  code: z.string().describe("TypeScript code to execute with the `render` client in scope"),
});

export type ExecuteToolInput = z.infer<typeof executeToolSchema>;

/** Execute the TypeScript code tool */
export const handleExecute = async (
  input: ExecuteToolInput,
  sandboxConfig: SandboxConfig,
): Promise<string> => {
  const result = await executeInSandbox(input.code, sandboxConfig);
  return formatExecutionResult(result);
};
