#!/usr/bin/env node
/**
 * Minimal reconstruction of the app-builder env wrapper referenced by the
 * npm scripts. Its original job was to resolve the app's `VITE_*` env before
 * delegating to the given command. Vite already loads `.env` / `.env.*` files
 * on its own, so this is a thin passthrough that runs `<args>` with stdio
 * inherited and mirrors the child's exit status.
 */
import { spawn } from "node:child_process";

const [cmd, ...args] = process.argv.slice(2);
if (!cmd) {
  console.error("with-app-env: no command given");
  process.exit(1);
}

const child = spawn(cmd, args, {
  stdio: "inherit",
  shell: process.platform === "win32",
});

child.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  else process.exit(code ?? 0);
});
child.on("error", (err) => {
  console.error(err);
  process.exit(1);
});
