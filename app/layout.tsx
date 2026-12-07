import type { Metadata } from "next";
import { FloatingContact } from "@/components/tem-one/FloatingContact";
import "./globals.css";

export const metadata: Metadata = {
  title: "ELETCO Electrical Switchgear Trading LLC",
  description:
    "ELETCO Electrical Switchgear Trading LLC supplies electrical products, switchgear, power tools, lighting, building materials, safety items, and industrial solutions across the UAE.",
  icons: {
    icon: "/assets/eletco-logo.webp",
    shortcut: "/assets/eletco-logo.webp",
    apple: "/assets/eletco-logo.webp",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Malayalam:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <FloatingContact />
      </body>
    </html>
  );
}


