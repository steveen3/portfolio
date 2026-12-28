import type { Metadata } from "next";
import "primereact/resources/themes/lara-dark-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "./globals.css";
import { LangProvider } from "@/lib/LangProvider";

export const metadata: Metadata = {
  title: "Steveen Dongmo — Ingénieur Logiciel Full-Stack .NET",
  description: "Portfolio de Steveen Dongmo, ingénieur logiciel full-stack .NET, Azure, Angular, React.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body><LangProvider>{children}</LangProvider></body>
    </html>
  );
}
