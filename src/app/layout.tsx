import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-geist-sans" });

export const metadata: Metadata = {
  title: {
    default: "SENVORA Technologies | Secure. Build. Innovate.",
    template: "%s | SENVORA Technologies",
  },
  description:
    "SENVORA Technologies delivers cybersecurity, software development, web solutions, and digital innovation for modern businesses.",
  icons: { icon: "/logo-mark.svg" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-white font-sans text-brand-navy antialiased">
        {children}
      </body>
    </html>
  );
}
