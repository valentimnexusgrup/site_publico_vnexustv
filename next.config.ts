import type { NextConfig } from "next";

const PAINEL = "https://admintv.vnexustec.com.br";
const SITE = "https://vnexustv.vnexustec.com.br";

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async redirects() {
    return [
      // Link fixo de download: o painel conta o download e manda para o arquivo da versão publicada.
      { source: "/baixar/:plataforma", destination: `${PAINEL}/baixar/:plataforma`, statusCode: 302 },
      // Domínio de produção da Vercel → domínio oficial (as prévias de branch têm outro endereço e não entram aqui).
      {
        source: "/:path*",
        has: [{ type: "host", value: "sitepublicvnexustv.vercel.app" }],
        destination: `${SITE}/:path*`,
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
