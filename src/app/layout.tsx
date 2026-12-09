import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { PrototypeShell } from "@/components/layout/PrototypeShell";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Ruka · Convivencia en armonía",
    template: "%s · Ruka",
  },
  description:
    "Ruka ordena las tareas, los gastos compartidos y la despensa de tu hogar para convivir en armonía con tus roomies.",
  applicationName: "Ruka",
  appleWebApp: {
    capable: true,
    title: "Ruka",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#f47a38",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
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
