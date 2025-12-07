import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ConditionalNavbar from "@/components/ConditionalNavbar";
import { AnalyticsProvider } from "@/components/AnalyticsProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NCTC - National Center for Technology Commercialization",
  description: "Connecting Research, Innovation, and Industry on One National Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className} suppressHydrationWarning>
        <AnalyticsProvider>
          <ConditionalNavbar />
          {children}
        </AnalyticsProvider>
      </body>
    </html>
  );
}
