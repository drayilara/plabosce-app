import type { Metadata } from "next";
import "./globals.css";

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
      <body
      >
        {children}
      </body>
    </html>
  );
}
