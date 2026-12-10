import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import Image from "next/image";
import "./globals.css";
import "./esqueleto.css";
import { Cabecera } from "../components/Cabecera";
import { Proveedores } from "../components/Proveedores";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--fuente-dm-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--fuente-space-grotesk",
});

export const metadata: Metadata = {
  title: "NEXO · Central de héroes",
  description: "Forma tu escuadrón y asígnalo a una misión.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${dmSans.variable} ${spaceGrotesk.variable}`}>
      <body>
        <Proveedores>
          <Cabecera />
          {children}
        </Proveedores>
        <footer className="pie-app">
          <Image
            src="/imagen/guardianes.png"
            alt="Los guardianes de Ciudad Nexo reunidos como equipo"
            width={180}
            height={72}
            className="pie-app-imagen"
          />
          <span>NEXO · Reto 04 · Frontend Universidad de Caldas</span>
        </footer>
      </body>
    </html>
  );
}
