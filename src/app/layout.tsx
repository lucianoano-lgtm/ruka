import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { PrototypeShell } from "@/components/layout/PrototypeShell";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Ruka · Convivencia en armonía",
  description:
    "Prototipo interactivo de alta fidelidad para Ruka: gastos compartidos, turnos, despensa y convivencia del hogar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="min-h-screen antialiased">
        <PrototypeShell>{children}</PrototypeShell>
      </body>
    </html>
  );
}
