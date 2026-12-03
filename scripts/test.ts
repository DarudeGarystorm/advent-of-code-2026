import { spawn } from "node:child_process";

const day = process.argv[2];

if (!day) {
  console.error("Usage: npm test -- <day>");
  process.exit(1);
}

const testFile = `src/tests/${day}.test.ts`;
const child = spawn(process.execPath, ["--test", testFile], { stdio: "inherit" });

child.on("exit", (code) => {
  process.exit(code ?? 1);
});
