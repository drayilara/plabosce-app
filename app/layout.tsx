import type { Metadata } from "next";
import { useEffect } from "react";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";
import MobileLayout from "@/layouts/MobileLayout";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/context/AuthContext";
import { NavProvider } from "@/context/NavContext";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Plabosce",
  description: "PLAB 2 prep on steroids",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
      <body>
        <AuthProvider>
          <NavProvider>
            <MobileLayout>{children}</MobileLayout>
            <Toaster position="top-center" reverseOrder={false} />
          </NavProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
