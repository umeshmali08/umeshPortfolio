import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";
import ShaderBackground from "@/components/ui/shader-background";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Umesh Sanjay Mali - Quality Analyst & QA Engineer",
  description: "Portfolio of Umesh Sanjay Mali, a QA Engineer with 4 years of experience in manual and automation testing across diverse domains including Community Collaboration, Public Records, E-commerce, Fantasy Gaming, and Social platforms.",
  keywords: ["QA Engineer", "Quality Analyst", "Playwright", "Selenium", "Automation Testing", "Manual Testing", "Python", "Umesh Mali"],
  authors: [{ name: "Umesh Sanjay Mali" }],
  openGraph: {
    title: "Umesh Sanjay Mali - Quality Analyst & QA Engineer",
    description: "4 years of experience in manual and automation testing across diverse domains",
    url: "https://portfolio.umeshmali.dev",
    siteName: "Umesh Mali Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Umesh Sanjay Mali - Quality Analyst & QA Engineer",
    description: "4 years of experience in manual and automation testing across diverse domains",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ThemeProvider attribute="class" defaultTheme="dark">
        <body
          className={`${jakartaSans.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground font-sans`}
        >
          <ShaderBackground />
            {children}
            <Toaster />
        </body>
      </ThemeProvider>
    </html>
  );
}
