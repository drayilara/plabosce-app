"use client";
import type { Metadata } from "next";
import { useEffect, useState } from "react";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";
import MobileLayout from "@/layouts/MobileLayout";
import { Toaster } from "react-hot-toast";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { MockProvider } from "@/context/MockContext";
import { NavProvider } from "@/context/NavContext";
import { usePathname, useRouter } from "next/navigation";
import DashboardLayout from "@/layouts/DashboardLayout";
import { Analytics } from "@vercel/analytics/react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import NavBar from "@/components/shared/NavBar";
import { NetworkStatusProvider } from "@/context/NetworkContext";
import NetworkNotifier from "@/components/shared/NetworkIndicator";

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

  const pagesWithNavbar = ["/dashboard", "/settings", "/modules", "/mocks"];

  console.log("still looping. from layout..")

  const shouldWrapWithLayout = pagesWithNavbar.includes(path);

  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
      <body>
        <AuthProvider>
          <NavProvider>
            <MockProvider>
              <MobileLayout>
                <NetworkStatusProvider>
                  <NetworkNotifier />
                <QueryClientProvider client={queryClient}>
                {shouldWrapWithLayout ? (
                  <DashboardLayout>
                    {children}
                  </DashboardLayout>
                ) : (
                  children
                )}
                 </QueryClientProvider>
                 </NetworkStatusProvider>
                 <Analytics />
              </MobileLayout>
              <Toaster position="top-center" reverseOrder={false} />
            </MockProvider>
          </NavProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
