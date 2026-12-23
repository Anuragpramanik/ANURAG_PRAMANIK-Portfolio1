import type { Metadata, Viewport } from "next";
import { Fraunces, Geist_Mono, Outfit } from "next/font/google";
import { Providers } from "@/components/providers";
import { profile } from "@/lib/data";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  preload: false,
});

const themeScript = `(function(){try{var t=localStorage.getItem("ap-theme");var mode=t==="light"||t==="dark"?t:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.classList.remove("light","dark");document.documentElement.classList.add(mode);document.documentElement.style.colorScheme=mode;}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL("https://anurag-pramanik.vercel.app"),
  title: "Anurag Pramanik | Software Engineer & AI Engineer",
  description: profile.summary,
  authors: [{ name: profile.name }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Anurag Pramanik | Software Engineer & AI Engineer",
    description: profile.summary,
    url: "https://anurag-pramanik.vercel.app",
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3efe6" },
    { media: "(prefers-color-scheme: dark)", color: "#10110f" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  telephone: profile.phones[0]?.href.replace("tel:", ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Durgam Cheruvu",
    addressLocality: "Hyderabad",
    postalCode: "500081",
    addressCountry: "IN",
  },
  sameAs: [profile.linkedin],
  alumniOf: "Hemchand Yadav University",
  knowsAbout: [
    "React",
    "Angular",
    "TypeScript",
    "NestJS",
    "Next.js",
    "Prompt Engineering",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${outfit.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-paper text-ink" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
