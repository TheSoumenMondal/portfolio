import type { Metadata } from "next";
import { Geist, Instrument_Serif, Ubuntu, Merriweather } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { ScrollToTop } from "@/components/ui/ScrollAnimations";
import ResizablePortfolioNavigation from "@/components/MainNavigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  weight: ['400'],
  style: 'normal',
  subsets: ['latin'],
  variable: '--font-instrument-serif'
})

const ubuntu = Ubuntu({
  weight: ['300', '400', '500', '700'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-ubuntu'
})

const merriweather = Merriweather({
  weight: ['300', '400', '700', '900'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-merriweather'
})

export const metadata: Metadata = {
  title: 'Soumen Mondal',
  description: 'Full-stack developer and software engineer. Building innovative solutions with modern technologies.',
  openGraph: {
    url: 'https://soumenmondal.vercel.app/',
    siteName: 'Soumen Mondal Portfolio',
    locale: 'en_US',
    type: 'website',
    images: [{
      url: '/open-graph.png',
      width: 1200,
      height: 630,
      alt: 'Soumen Mondal - Portfolio'
    }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${instrumentSerif.variable} ${ubuntu.variable} ${merriweather.variable} antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <ResizablePortfolioNavigation />
            <div className="relative z-10">
              {children}
            </div>
            <ScrollToTop />
          </ThemeProvider>
      </body>
    </html>
  );
}
