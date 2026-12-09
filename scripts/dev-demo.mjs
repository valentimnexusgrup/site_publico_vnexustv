// Sobe o site em modo demonstração (dados de exemplo) para comparar com o protótipo.
import { spawn } from "node:child_process";
process.env.VX_DEMO = "1";
spawn("npx", ["next", "dev", "-p", "3001"], { stdio: "inherit", shell: true, env: process.env });
