"use client";
import type { Metadata } from "next";
import { useEffect, useState } from "react";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";
import MobileLayout from "@/layouts/MobileLayout";
import { Toaster } from "react-hot-toast";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { NavProvider } from "@/context/NavContext";
import { usePathname, useRouter } from "next/navigation";
import DashboardLayout from "@/layouts/DashboardLayout";
import { Analytics } from "@vercel/analytics/react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import NavBar from "@/components/shared/NavBar";
import {
  RoomContext,
} from "@livekit/components-react";
import { Room } from "livekit-client";
import { Fira_Code } from 'next/font/google'
import Script from "next/script";

const firaCode = Fira_Code({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-fira-code',
})

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const path = usePathname();
  const queryClient = new QueryClient();
  const [room] = useState(() => new Room());

  const pagesWithNavbar = ["/dashboard", "/settings", "/modules", "/mocks"];

  console.log("still looping. from layout..")

  const shouldWrapWithLayout = pagesWithNavbar.includes(path);

  return (
    <html
      lang="en"
      className={`${inter.variable} ${firaCode.variable} ${oswald.variable}`}
    >
      <body>
        <QueryClientProvider client={queryClient}>
          <RoomContext.Provider value={room}>
            <AuthProvider>
              <NavProvider>
                <MobileLayout>
                  {shouldWrapWithLayout ? (
                    <DashboardLayout>{children}</DashboardLayout>
                  ) : (
                    children
                  )}
                  <Analytics />
                </MobileLayout>
                <Toaster position="top-center" reverseOrder={false} />
              </NavProvider>
            </AuthProvider>
          </RoomContext.Provider>
        </QueryClientProvider>

        {/* The Google Analytics Scripts */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-61D0PTT8ZG"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-61D0PTT8ZG');
          `}
        </Script>
      </body>
    </html>
  );
}

