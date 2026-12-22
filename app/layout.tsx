import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Javier Hernández | Desarrollador de Software",
  description:
    "Portafolio profesional de Javier Hernández Méndez. Desarrollo full stack, aplicaciones web, e-commerce y soluciones de software.",
  metadataBase: new URL("https://github.com/XxprogunxX/portafolio"),
  openGraph: {
    title: "Javier Hernández | Desarrollador de Software",
    description: "Desarrollo de software y soluciones web full stack.",
    type: "website",
    locale: "es_MX",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}