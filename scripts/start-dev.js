const { spawn } = require("node:child_process");
const path = require("node:path");

const projectRoot = path.resolve(__dirname, "..");
const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";

const commands = [
  {
    name: "backend",
    args: ["--prefix", "backend", "run", "dev"],
  },
  {
    name: "frontend",
    args: ["--prefix", "frontend", "run", "dev"],
  },
];

const children = [];
let shuttingDown = false;

function stopChild(child) {
  if (!child.pid) {
    return;
  }

  if (process.platform === "win32") {
    spawn("taskkill", ["/pid", String(child.pid), "/T", "/F"], {
      stdio: "ignore",
    });
    return;
  }

  child.kill("SIGTERM");
}

function stopAll() {
  for (const child of children) {
    stopChild(child);
  }
}

function shutdown(signal) {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;
  console.log(`\n[dev] ${signal} received. Stopping frontend and backend...`);
  stopAll();
}

for (const command of commands) {
  console.log(`[dev] Starting ${command.name}: npm ${command.args.join(" ")}`);

  const executable = process.platform === "win32" ? "cmd.exe" : npmCommand;
  const args =
    process.platform === "win32"
      ? ["/d", "/s", "/c", npmCommand, ...command.args]
      : command.args;

  const child = spawn(executable, args, {
    cwd: projectRoot,
    stdio: "inherit",
  });

  children.push(child);

  child.on("exit", (code, signal) => {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    console.log(
      `[dev] ${command.name} stopped${signal ? ` by ${signal}` : ` with code ${code}`}.`
    );
    stopAll();
    process.exit(code ?? 1);
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("exit", stopAll);
