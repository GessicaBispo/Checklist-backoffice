import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Checklist Backoffice",
    template: "%s | Checklist Backoffice",
  },
  description: "Painel operacional para acompanhar fluxos, equipes e ocorrências.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
