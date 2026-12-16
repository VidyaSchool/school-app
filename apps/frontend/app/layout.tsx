import type { Metadata } from "next";
import { Geist, Geist_Mono, Google_Sans_Flex } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css";

const googleSansFlex = Google_Sans_Flex({
  variable: "--font-google-sans-flex",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://vidyaschool.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "VidyaSchool | Empowering Minds, Shaping Futures",
  description: "Welcome to VidyaSchool, a premier educational portal dedicated to academic excellence, STEM innovation, and holistic student growth through co-curricular arts.",
  keywords: ["VidyaSchool", "school portal", "academics", "STEM education", "performing arts", "student portal", "teacher portal"],
  icons: {
    icon: "/assets/vidyaschool/Logo/vidyaSG_no_bg.png?v=2",
    shortcut: "/assets/vidyaschool/Logo/vidyaSG_no_bg.png?v=2",
    apple: "/assets/vidyaschool/Logo/vidyaSG_no_bg.png?v=2",
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' }
  ]
}

import { PWARegister } from "@/components/pwa-register"
import { LazySearchHost } from "@/components/lazy-search-host"
import { LazyToaster } from "@/components/lazy-toaster"
import { Analytics } from "@vercel/analytics/next"
import { SessionProvider } from "@/contexts/session-context"
import { SmoothScroll } from "@/components/smooth-scroll"

const isVercel = process.env.VERCEL === "1";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${googleSansFlex.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://i.ytimg.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.youtube-nocookie.com" />
        <link rel="dns-prefetch" href="https://www.youtube.com" />
      </head>
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
        >
          <SessionProvider>
            <PWARegister />
            <LazySearchHost />
            <SmoothScroll>
              {children}
            </SmoothScroll>
            {isVercel && <Analytics />}
            <LazyToaster />
          </SessionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
