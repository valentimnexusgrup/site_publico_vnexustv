import type { NextConfig } from "next";

const PAINEL = "https://admintv.vnexustec.com.br";

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async redirects() {
    return [
      // Link fixo de download: o painel conta o download e manda para o arquivo da versão publicada.
      { source: "/baixar/:plataforma", destination: `${PAINEL}/baixar/:plataforma`, statusCode: 302 },
      // www → domínio sem www
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.vnexustec.com.br" }],
        destination: "https://vnexustec.com.br/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
