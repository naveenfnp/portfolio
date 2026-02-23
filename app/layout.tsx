import type { Metadata } from "next";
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
  metadataBase: new URL("https://sandeepkumar.tech"),
  title: "Sandeep Kumar | AI-Native HR Tech Architect",
  description:
    "HR Tech Product Leader with 16+ years architecting multi-platform HRMS ecosystems, deploying AI agents, and driving enterprise transformation at scale across global organizations.",
  keywords: [
    "HR Tech",
    "AI Agents",
    "HRMS Architecture",
    "Enterprise Transformation",
    "Multi-Platform Integration",
    "SAP SuccessFactors",
    "Darwinbox",
    "HR Automation",
    "LLM",
    "MCP Protocol",
    "Data Pipelines",
    "People Tech",
  ],
  authors: [{ name: "Sandeep Kumar" }],
  creator: "Sandeep Kumar",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://sandeepkumar.tech",
    title: "Sandeep Kumar | AI-Native HR Tech Architect",
    description:
      "Engineering the AI layer of enterprise HR. 16+ years of multi-platform HRMS orchestration, AI agent deployment, and enterprise-scale transformation.",
    siteName: "Sandeep Kumar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sandeep Kumar | AI-Native HR Tech Architect",
    description:
      "Engineering the AI layer of enterprise HR. 16+ years of multi-platform HRMS orchestration, AI agent deployment, and enterprise-scale transformation.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sandeep Kumar",
    jobTitle: "AI-Native HR Tech Architect",
    description:
      "HR Tech Product Leader with 16+ years architecting multi-platform HRMS ecosystems, deploying AI agents, and driving enterprise transformation at scale.",
    url: "https://sandeepkumar.tech",
    email: "sandeep.kumar2600@gmail.com",
    telephone: "+919911495149",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gurgaon",
      addressCountry: "IN",
    },
    sameAs: ["https://linkedin.com/in/hrsandeepk"],
    knowsAbout: [
      "HR Technology",
      "AI Agents",
      "HRMS Architecture",
      "Enterprise Transformation",
      "Data Pipelines",
      "Multi-Platform Integration",
      "SAP SuccessFactors",
      "Darwinbox",
      "LLM Operationalization",
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "XLRI Jamshedpur",
    },
    award: [
      "People Matters SME HR Award 2023",
      "Top HR Minds India 2019 - World HRD Congress",
    ],
  };

  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
