"use client";
import React from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import Footer from "../components/Footer/page";
import Navbar from "../components/Navbar";
import { usePathname } from "next/navigation";
import { shouldShowFooter } from "../utils/footerVisibility";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "../context/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"]
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
});

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1
    }
  }
});

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Get current pathname
  const pathname = usePathname();

  // Check if current page should have footer
  const displayFooter = shouldShowFooter(pathname);

  return (
    <html lang="en">
      <head>
        <title>Spacely</title>
        <meta name="description" content="Spacely" />
      </head>
      <body
        className={`
          ${geistSans.variable} 
          ${geistMono.variable} 
          antialiased min-h-screen flex flex-col
        `}
      >
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <Navbar />
            <Toaster position="top-center" reverseOrder={false} />
            {children}
            {displayFooter && <Footer />}
          </AuthProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
