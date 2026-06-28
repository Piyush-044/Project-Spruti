import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import CustomCursor from "@/components/ui/CustomCursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

import { AppProvider } from "@/context/AppContext";

export const metadata: Metadata = {
  title: "SPURTI AI – Your AI Learning Companion",
  description: "SPURTI AI uses Artificial Intelligence to help students stay consistent, recover from setbacks, and achieve their goals through motivation, gamification, and personalized guidance.",
  keywords: ["AI education", "student motivation", "learning companion", "AI tutor", "personalized learning", "gamified education"],
  authors: [{ name: "SPURTI AI Team" }],
  openGraph: {
    title: "SPURTI AI – Your AI Learning Companion",
    description: "Next-generation AI Operating System for Student Success. Stay motivated. Stay consistent. Finish every learning journey.",
    type: "website",
    url: "https://spurti.ai",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SPURTI AI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SPURTI AI – Your AI Learning Companion",
    description: "Next-generation AI Operating System for Student Success.",
  },
  themeColor: "#050816",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable} font-sans bg-bg-primary text-white antialiased overflow-x-hidden`}
      >
        <AppProvider>
          <CustomCursor />
          {children}
          <Toaster
            theme="dark"
            position="top-right"
            toastOptions={{
              style: {
                background: "rgba(10,15,46,0.9)",
                border: "1px solid rgba(59,130,246,0.2)",
                backdropFilter: "blur(20px)",
                color: "#fff",
              },
            }}
          />
        </AppProvider>
      </body>
    </html>
  );
}
