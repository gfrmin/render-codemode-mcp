import { transform } from "esbuild";

/** Transpile TypeScript to JavaScript using esbuild (type-stripping only, ~1ms) */
export const transpileTypeScript = async (code: string): Promise<string> => {
  const result = await transform(code, {
    loader: "ts",
    target: "es2022",
  });
  // Strip any trailing export {} that esbuild may add
  return result.code.replace(/export\s*\{\s*\}\s*;\s*$/m, "");
};
