import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { type CommandItem } from "@/components/layout/CommandMenu";
import { navLinks, site } from "@/data/site";
import { getAllWork, getAllPosts, getAllLife } from "@/lib/content";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.valueProp,
  alternates: {
    types: { "application/rss+xml": "/feed.xml" },
  },
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.valueProp,
    url: site.url,
    siteName: site.name,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

function buildCommandItems(): CommandItem[] {
  return [
    ...navLinks.map((l) => ({ label: l.label, href: l.href, group: "Pages" })),
    ...getAllWork().map((w) => ({
      label: w.title,
      href: `/work/${w.slug}`,
      group: "Work",
    })),
    ...getAllPosts().map((p) => ({
      label: p.title,
      href: `/writing/${p.slug}`,
      group: "Writing",
    })),
    ...getAllLife().map((s) => ({
      label: s.title,
      href: `/life/${s.slug}`,
      group: "Life",
    })),
  ];
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Nav commandItems={buildCommandItems()} />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
