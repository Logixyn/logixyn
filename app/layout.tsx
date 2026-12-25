import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Syne } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import CommandPalette from "@/components/CommandPalette";
import Cursor from "@/components/Cursor";
import ChatWidget from "@/components/ChatWidget";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  // Required for absolute canonical/OG URLs and for the sitemap to agree with
  // what Search Console crawls.
  metadataBase: new URL(`https://${siteConfig.domain}`),
  // Per-page title/description/canonical/OG/Twitter live in each page via
  // pageMetadata() so subpages never inherit the homepage's values.
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `https://${siteConfig.domain}/#organization`,
  sameAs: [...Object.values(siteConfig.socials), "https://github.com/Logixyn"],
  email: siteConfig.contactEmail,
  logo: `https://${siteConfig.domain}/apple-icon.png`,
  name: siteConfig.name,
  url: `https://${siteConfig.domain}/`,
  telephone: "+1-704-781-7039",
  description: siteConfig.description,
  founder: { "@type": "Person", name: siteConfig.founder.name },
  location: { "@type": "Place", name: "Charlotte, North Carolina, USA" },
  areaServed: "Worldwide",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${syne.variable} ${plusJakartaSans.variable} font-body bg-surface text-ink`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-pill focus:bg-accent focus:px-4 focus:py-2 focus:text-surface"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
        <noscript><style>{`main [style*="opacity:0"], main [style*="opacity: 0"] { opacity: 1 !important; } main [style*="translateY"] { transform: none !important; }`}</style></noscript>
        <SmoothScroll />
        <CommandPalette />
        <Cursor />
        {/* Film-grain overlay — kills the flat-gradient look */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-50 opacity-[0.05]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
