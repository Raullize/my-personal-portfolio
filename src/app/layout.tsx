import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Inter, Poppins, JetBrains_Mono } from "next/font/google";
import ClientRootWrapper from "@/components/ui/ClientRootWrapper";
import "./globals.css";
import { LanguageProvider } from "@/hooks/useLanguage";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-poppins",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Raul Lize Teixeira | Software Engineer",
  description: "Portfólio profissional de Raul Lize Teixeira, Engenheiro de Software na Finnet e tecnólogo em Sistemas para Internet.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" }
    ],
    apple: "/apple-touch-icon.png"
  }
};

export const viewport: Viewport = {
  themeColor: "#050816"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className="dark">
      <body
        className={`${inter.variable} ${poppins.variable} ${jetbrainsMono.variable} font-sans bg-black text-gray-100 overflow-x-hidden min-h-screen`}
      >
        <LanguageProvider>
          <ClientRootWrapper>
            {children}
          </ClientRootWrapper>
        </LanguageProvider>
      </body>
    </html>
  );
}