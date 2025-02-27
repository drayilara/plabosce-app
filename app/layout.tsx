import type { Metadata } from "next";
import "./globals.css";
import MobileLayout from "@/app/layouts/MobileLayout";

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
    <html lang="en">
      <body>
        <MobileLayout>{children}</MobileLayout>
      </body>
    </html>
  );
}
