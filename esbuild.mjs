import { build } from "esbuild";

await build({
  entryPoints: ["src/extension.ts"],
  outfile: "out/extension.js",
  platform: "node",
  target: "node18",
  format: "cjs",
  external: ["vscode"],
  bundle: true,
  minify: true,
  treeShaking: true,
});
