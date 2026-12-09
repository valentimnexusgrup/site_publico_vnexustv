# Site VNEXUS TV

Site público de download do VNEXUS TV — https://vnexustv.vnexustec.com.br

- Next.js (App Router) + TypeScript, hospedado na Vercel. Sem banco e sem chaves.
- Versões e planos vêm do painel (`https://admintv.vnexustec.com.br/api/publico/versoes` e `/planos`), revalidados a cada 60 s.
- `/baixar/{plataforma}` redireciona (302) para o painel, que conta o download.
- Configurações (código do Downloader, vídeos, badges das lojas): `src/config/site.ts`.

```bash
npm install
npm run dev     # http://localhost:3000 (dados reais do painel)
npm run demo    # http://localhost:3001 (dados de exemplo, para comparar com o protótipo)
npm run build
```
