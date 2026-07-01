import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import "primeicons/primeicons.css";

import { AppSidebar } from "@/components/app-sidebar";
import { InlineScript } from "@/components/inline-script";
import { PrimeSSRProvider } from "@/components/prime-provider";
import { SidebarInset, SidebarProvider } from "@/components/layout/sidebar";

const inter = localFont({
  variable: "--font-inter",
  display: "swap",
  src: [
    {
      path: "../fonts/inter/InterVariable.woff2",
      style: "normal",
      weight: "100 900",
    },
    {
      path: "../fonts/inter/InterVariable-Italic.woff2",
      style: "italic",
      weight: "100 900",
    },
  ],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ojo de Tigre Reportes",
  description: "Panel de reportes de Ojo de Tigre",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <InlineScript
          html={`(function(){try{var s=localStorage.getItem("lumina-theme");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark")}catch(e){}})()`}
        />
      </head>
      <body className="min-h-full">
        <PrimeSSRProvider>
          <SidebarProvider>
            <AppSidebar />
            <SidebarInset>{children}</SidebarInset>
          </SidebarProvider>
        </PrimeSSRProvider>
      </body>
    </html>
  );
}
