import type { Metadata } from "next";
import { Noto_Serif_Display, Nunito } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/sections/Footer";
import { siteConfig } from "@/data/portfolio";

// No `weight` option: both are variable fonts, and omitting it avoids a
// Turbopack bug with Google Fonts URLs that carry extra query params.
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

const notoSerifDisplay = Noto_Serif_Display({
  variable: "--font-noto-serif-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sara Park | Full Stack Software Engineer",
  description: `${siteConfig.name} — ${siteConfig.shortDescription}`,
};

// Dark is the default theme: only an explicit saved "light" turns it off.
// Runs before paint so there is no flash of the wrong theme.
const themeScript = `(function(){try{var s=localStorage.getItem('theme-preference');document.documentElement.classList.toggle('dark',s!=='light');}catch(e){document.documentElement.classList.add('dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${nunito.variable} ${notoSerifDisplay.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
