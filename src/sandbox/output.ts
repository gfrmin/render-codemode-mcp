const MAX_OUTPUT_BYTES = 50_000;

/** Truncate a string to a maximum byte length with a notice */
const truncate = (text: string, maxBytes: number = MAX_OUTPUT_BYTES): string => {
  const encoder = new TextEncoder();
  const bytes = encoder.encode(text);
  if (bytes.length <= maxBytes) return text;
  const truncated = new TextDecoder().decode(bytes.slice(0, maxBytes));
  return `${truncated}\n\n[output truncated, showing first ${maxBytes} bytes of ${bytes.length} total]`;
};

/** Console shim that captures log/warn/error output */
export interface CapturedConsole {
  log: (...args: unknown[]) => void;
  info: (...args: unknown[]) => void;
  warn: (...args: unknown[]) => void;
  error: (...args: unknown[]) => void;
  debug: (...args: unknown[]) => void;
}

export interface CapturedOutput {
  logs: string[];
  errors: string[];
}

/** Create a console shim that captures output into arrays */
export const createConsoleCapture = (): {
  console: CapturedConsole;
  getOutput: () => CapturedOutput;
} => {
  const logs: string[] = [];
  const errors: string[] = [];

  const format = (...args: unknown[]): string =>
    args
      .map((a) =>
        typeof a === "string" ? a : JSON.stringify(a, null, 2) ?? String(a),
      )
      .join(" ");

  return {
    console: {
      log: (...args: unknown[]) => logs.push(format(...args)),
      info: (...args: unknown[]) => logs.push(format(...args)),
      warn: (...args: unknown[]) => logs.push(`[warn] ${format(...args)}`),
      error: (...args: unknown[]) => errors.push(format(...args)),
      debug: (...args: unknown[]) => logs.push(`[debug] ${format(...args)}`),
    },
    getOutput: () => ({ logs, errors }),
  };
};

/** Result from sandbox code execution */
export interface ExecutionResult {
  result: string | undefined;
  logs: string[];
  errors: string[];
}

/** Format an ExecutionResult into a human-readable string for the MCP response */
export const formatExecutionResult = (result: ExecutionResult): string => {
  const parts: string[] = [];

  if (result.logs.length > 0) {
    parts.push(result.logs.join("\n"));
  }

  if (result.result !== undefined) {
    parts.push(result.logs.length > 0 ? `\n→ ${result.result}` : result.result);
  }

  if (result.errors.length > 0) {
    parts.push(`\n[errors]\n${result.errors.join("\n")}`);
  }

  const output = parts.join("\n") || "(no output)";
  return truncate(output);
};
