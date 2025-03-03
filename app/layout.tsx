import type { Metadata } from "next";
import {Oswald, Inter} from "next/font/google"
import "./globals.css";
import MobileLayout from "@/layouts/MobileLayout";
import { Toaster } from 'react-hot-toast';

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
        <MobileLayout>{children}</MobileLayout>
        <Toaster position="top-center" reverseOrder={false} />
      </body>
      
    </html>
  );
}
