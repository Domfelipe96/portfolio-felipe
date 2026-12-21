import type { Metadata } from "next";
import "./globals.css";

const titulo = "Felipe Domiciano de Menezes | Desenvolvedor Front-End";
const descricao =
  "Portfólio de Felipe Domiciano de Menezes, desenvolvedor front-end em São Paulo: projetos, competências, trajetória e certificados.";

export const metadata: Metadata = {
  // Definir NEXT_PUBLIC_SITE_URL no build com a URL pública (prévia ou oficial)
  // para as imagens de compartilhamento resolverem absolutas.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: titulo,
  description: descricao,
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
        alt: "Felipe Domiciano de Menezes, desenvolvedor front-end em São Paulo — projetos Leaf Tech, Football Predict e Currículo Felipe",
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
      <body>{children}</body>
    </html>
  );
}
