import type { Metadata } from "next";
import "./globals.css";

const titulo = "Felipe Domiciano de Menezes | Desenvolvedor Front-End";
const descricao =
  "Portfólio de Felipe Domiciano de Menezes, desenvolvedor front-end em São Paulo: projetos, competências, trajetória e certificados.";

const urlOficial = "https://domfelipe96.github.io/portfolio-felipe/";

// Tokens opcionais, definidos no build apenas após aprovação do Felipe:
// - NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION: código de verificação do Search Console (meta tag)
// - NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN: token do Cloudflare Web Analytics
// Sem token, nada é injetado e o build segue igual.
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const cfAnalyticsToken = process.env.NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN;

export const metadata: Metadata = {
  // Definir NEXT_PUBLIC_SITE_URL no build com a URL pública (prévia ou oficial)
  // para as imagens de compartilhamento resolverem absolutas.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? urlOficial),
  title: titulo,
  description: descricao,
  alternates: {
    canonical: urlOficial,
  },
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
  openGraph: {
    title: titulo,
    description: descricao,
    type: "website",
    locale: "pt_BR",
    siteName: "Portfólio — Felipe Domiciano de Menezes",
    images: [
      {
        url: "https://domfelipe96.github.io/portfolio-felipe/og.png",
        width: 1200,
        height: 630,
        alt: "Felipe Domiciano de Menezes, desenvolvedor front-end em São Paulo — projetos Leaf Tech, Football Predict e DevFelipe",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: titulo,
    description: descricao,
    images: ["https://domfelipe96.github.io/portfolio-felipe/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        {cfAnalyticsToken ? (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: cfAnalyticsToken })}
          />
        ) : null}
      </body>
    </html>
  );
}
