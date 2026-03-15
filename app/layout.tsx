import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Intellium AI — Where Intelligence Becomes Infrastructure",
  description:
    "Intellium AI is building the infrastructure layer for enterprise AI systems. Request early access.",
  metadataBase: new URL("https://intellium.ai"),
  openGraph: {
    title: "Intellium AI",
    description: "Where Intelligence Becomes Infrastructure",
    url: "https://intellium.ai",
    siteName: "Intellium AI",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Intellium AI",
    description: "Where Intelligence Becomes Infrastructure",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
