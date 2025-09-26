import concurrently from "concurrently";

concurrently([
  {
    command: "bun run dev",
    cwd: "packages/server",
    name: "server",
    prefixColor: "blue",
  },
  {
    command: "bun run dev",
    cwd: "packages/client",
    name: "client",
    prefixColor: "green",
  },
]);
