import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Felipe Domiciano de Menezes | Desenvolvedor Front-End",
  description:
    "Portfólio de Felipe Domiciano de Menezes, desenvolvedor front-end em São Paulo: projetos, competências, trajetória e certificados.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
