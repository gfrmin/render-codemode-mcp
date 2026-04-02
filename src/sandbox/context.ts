import vm from "node:vm";
import { createRenderClient, type RenderClient } from "../client/render-client.js";
import { transpileTypeScript } from "./transpile.js";
import { createConsoleCapture, formatExecutionResult, type ExecutionResult } from "./output.js";

const DEFAULT_SYNC_TIMEOUT_MS = 5_000;
const DEFAULT_ASYNC_TIMEOUT_MS = 30_000;

export interface SandboxConfig {
  apiKey: string;
  baseUrl?: string;
  syncTimeoutMs?: number;
  asyncTimeoutMs?: number;
}

/** Execute TypeScript code in a sandboxed vm context with the Render client available */
export const executeInSandbox = async (
  code: string,
  config: SandboxConfig,
): Promise<ExecutionResult> => {
  const { console: consoleShim, getOutput } = createConsoleCapture();
  const renderClient = createRenderClient({
    apiKey: config.apiKey,
    baseUrl: config.baseUrl,
  });

  // Transpile TypeScript to JavaScript
  const jsCode = await transpileTypeScript(code);

  // Wrap in async IIFE so top-level await works.
  // The last expression is captured via an explicit __result__ variable
  // if the user code ends with an expression.
  const wrappedCode = `(async () => { ${jsCode} })()`;

  // Build the vm context with only the render client and safe globals
  const context = vm.createContext({
    render: renderClient,
    console: consoleShim,
    // Safe standard globals
    JSON,
    Date,
    Array,
    Object,
    Map,
    Set,
    RegExp,
    Math,
    Number,
    String: globalThis.String,
    Boolean,
    Symbol,
    Error,
    TypeError,
    RangeError,
    Promise,
    parseInt,
    parseFloat,
    isNaN,
    isFinite,
    encodeURIComponent,
    decodeURIComponent,
    encodeURI,
    decodeURI,
    URL,
    URLSearchParams,
    TextEncoder,
    TextDecoder,
    // Explicitly deny dangerous globals
    process: undefined,
    require: undefined,
    import: undefined,
    globalThis: undefined,
    global: undefined,
    fetch: undefined,
    setTimeout: undefined,
    setInterval: undefined,
    setImmediate: undefined,
    queueMicrotask: undefined,
  });

  const syncTimeout = config.syncTimeoutMs ?? DEFAULT_SYNC_TIMEOUT_MS;
  const asyncTimeout = config.asyncTimeoutMs ?? DEFAULT_ASYNC_TIMEOUT_MS;

  try {
    // runInNewContext returns the Promise from the async IIFE.
    // The sync timeout catches infinite synchronous loops.
    const resultPromise = vm.runInContext(wrappedCode, context, {
      filename: "render-execute.js",
      timeout: syncTimeout,
    });

    // Race against our own timeout for async operations
    const result = await Promise.race([
      resultPromise,
      new Promise((_, reject) =>
        setTimeout(
          () => reject(new Error(`Execution timed out after ${asyncTimeout}ms`)),
          asyncTimeout,
        ),
      ),
    ]);

    const { logs, errors } = getOutput();
    return {
      result: result !== undefined
        ? JSON.stringify(result, null, 2)
        : undefined,
      logs,
      errors,
    };
  } catch (err) {
    const { logs, errors } = getOutput();
    const errorMessage = err instanceof Error ? err.message : String(err);
    return {
      result: undefined,
      logs,
      errors: [...errors, errorMessage],
    };
  }
};

/** Format execution result for MCP tool response */
export { formatExecutionResult };
