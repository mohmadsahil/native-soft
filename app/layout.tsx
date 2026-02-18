import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Navite Soft - Transforming Ideas Into Digital Reality",
    template: "%s | Navite Soft"
  },
  description: "Leading software development and digital marketing agency specializing in web development, mobile apps, UI/UX design, SEO, and branding solutions.",
  keywords: ["software development", "web development", "mobile apps", "digital marketing", "SEO", "UI/UX design", "branding"],
  authors: [{ name: "Navite Soft" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://navitesoft.com",
    title: "Navite Soft - Transforming Ideas Into Digital Reality",
    description: "Leading software development and digital marketing agency",
    siteName: "Navite Soft",
  },
  twitter: {
    card: "summary_large_image",
    title: "Navite Soft - Transforming Ideas Into Digital Reality",
    description: "Leading software development and digital marketing agency",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange={false}
          storageKey="navitesoft-theme"
        >
          <PageTransition />
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
