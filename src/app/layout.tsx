import type { Metadata } from "next";
import "./globals.css";
import Background from "src/components/Background";

export const metadata: Metadata = {
  title: "SASHANK | Software Engineer & Designer",
  description:
    "An interactive software engineering experience — combining precision engineering with editorial design and delightful interactions.",
  keywords: [
    "Software Engineer",
    "Frontend Developer",
    "Machine Learning",
    "Interactive Portfolio",
    "Next.js",
    "GSAP",
    "React",
    "TypeScript",
  ],
  authors: [{ name: "Sashank" }],
  openGraph: {
    title: "SASHANK | Software Engineer & Designer",
    description:
      "An interactive software engineering experience — combining precision engineering with editorial design.",
    url: "https://sashank.dev",
    siteName: "Sashank",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SASHANK | Software Engineer & Designer",
    description:
      "An interactive software engineering experience — combining precision engineering with editorial design.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/cormorant-garamond-latin-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/cormorant-garamond-latin-italic-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/inter-latin-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="text-brand-text min-h-screen relative selection:bg-brand-neutral select-none transition-colors duration-700">
        <Background />
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
