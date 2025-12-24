import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ABM Moto Club | Associação de Bikers Motoclube - Capim Grosso BA",
  description: "ABM - Associação de Bikers Motoclube de Capim Grosso, Bahia. Irmandade sobre duas rodas. Junte-se à nossa família de motociclistas.",
  keywords: ["moto club", "motoclube", "ABM", "Capim Grosso", "Bahia", "bikers", "motociclistas", "irmandade"],
  openGraph: {
    title: "ABM Moto Club | Capim Grosso BA",
    description: "Irmandade sobre duas rodas - Associação de Bikers Motoclube de Capim Grosso, Bahia",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
