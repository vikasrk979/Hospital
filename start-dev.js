const { spawn } = require("child_process");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const backendDir = path.join(rootDir, "backend");
const isWindows = process.platform === "win32";
const npmCmd = isWindows ? "npm.cmd" : "npm";
const reactScripts = path.join(
  rootDir,
  "node_modules",
  ".bin",
  isWindows ? "react-scripts.cmd" : "react-scripts"
);

const backend = spawn(npmCmd, ["start"], {
  cwd: backendDir,
  stdio: "inherit",
  shell: isWindows
});

const frontend = spawn(reactScripts, ["start"], {
  cwd: rootDir,
  stdio: "inherit",
  shell: isWindows
});

const shutdown = () => {
  if (!backend.killed) {
    backend.kill();
  }

  if (!frontend.killed) {
    frontend.kill();
  }
};

backend.on("exit", (code) => {
  if (code && code !== 0) {
    console.error("Backend exited with code", code);
    shutdown();
    process.exit(code);
  }
});

frontend.on("exit", (code) => {
  shutdown();
  process.exit(code || 0);
});

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
