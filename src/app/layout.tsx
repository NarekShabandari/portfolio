import { Header } from "@/components/Header";
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Narek Shabandari",
  description: "Narek Shabandari portfolio and contact information",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // test
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      {typeof window !== "undefined" && (
        <head>
          {process.env.NEXT_PUBLIC_UMAMI_URL &&
            process.env.NEXT_PUBLIC_UMAMI_ID && (
              <script
                defer
                src={`${process.env.NEXT_PUBLIC_UMAMI_URL}/script.js`}
                data-website-id={process.env.NEXT_PUBLIC_UMAMI_ID}
              />
            )}
        </head>
      )}
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider attribute="class">
          <div className="bg-background">
            <Header />
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
