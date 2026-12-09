// Sobe o site em modo demonstração para comparar com o protótipo.
//   npm run demo          → porta 3001: versões, planos e conteúdo de exemplo (src/demo/)
//   npm run demo -- real  → porta 3003: versões e planos de exemplo + conteúdo REAL da rota /api/publico/site
import { spawn } from "node:child_process";
const real = process.argv.includes("real");
process.env.VX_DEMO = "1";
if (real) process.env.VX_SITE_REAL = "1";
spawn("npx", ["next", "dev", "-p", real ? "3003" : "3001"], { stdio: "inherit", shell: true, env: process.env });
