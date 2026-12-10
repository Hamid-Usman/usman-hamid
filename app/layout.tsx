import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "./components/navbar";
import { SITE_CONFIG, SITE_URL } from "./lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: SITE_CONFIG.keywords,
  authors: [{ name: SITE_CONFIG.name, url: SITE_URL }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  category: "technology",
  alternates: {
    canonical: "/",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    creator: SITE_CONFIG.xHandle,
  },
};

export const viewport: Viewport = {
  themeColor: SITE_CONFIG.themeColor,
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_CONFIG.name,
      alternateName: SITE_CONFIG.shortName,
      jobTitle: SITE_CONFIG.role,
      description: SITE_CONFIG.description,
      url: SITE_URL,
      email: `mailto:${SITE_CONFIG.email}`,
      telephone: SITE_CONFIG.phone,
      sameAs: [SITE_CONFIG.github, SITE_CONFIG.x],
      knowsAbout: [
        "Next.js",
        "React Native",
        "Expo",
        "TypeScript",
        "NestJS",
        "Django",
        "Tailwind CSS",
        "Framer Motion",
        "Redis",
        "Docker",
        "Distributed Systems",
        "Fullstack Development",
        "Mobile App Development",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_CONFIG.title,
      description: SITE_CONFIG.description,
      author: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en-US",
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#projects`,
      name: "Featured Software Projects",
      itemListElement: [
        {
          "@type": "SoftwareApplication",
          position: 1,
          name: "Cyclops",
          applicationCategory: "BusinessApplication",
          url: "https://cyclops-two.vercel.app/",
          author: { "@id": `${SITE_URL}/#person` },
        },
        {
          "@type": "SoftwareApplication",
          position: 2,
          name: "Hecates-engine",
          applicationCategory: "DeveloperApplication",
          url: "https://hecate-six.vercel.app/",
          author: { "@id": `${SITE_URL}/#person` },
        },
        {
          "@type": "SoftwareApplication",
          position: 3,
          name: "Zooma",
          applicationCategory: "MobileApplication",
          operatingSystem: "Android, iOS",
          author: { "@id": `${SITE_URL}/#person` },
        },
        {
          "@type": "WebApplication",
          position: 4,
          name: "ProjectGenius",
          url: "https://www.projectgenius.com.ng/",
          author: { "@id": `${SITE_URL}/#person` },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-background2 text-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
