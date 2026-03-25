import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AISLACON | Ingeniería Constructiva y Climatización de Precisión",
  description: "Firma de ingeniería especializada en la construcción llave en mano de ambientes controlados, cuartos limpios y data centers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.className} antialiased selection:bg-[#06B6D4] selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
