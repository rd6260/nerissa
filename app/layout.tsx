import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Nerissa — Your practice. Your AI workforce.",
  description:
    "Nerissa is an AI operating system and coordinated AI workforce built for advocates. Case management, document organization, legal drafting, research with citations, and document intelligence.",
  icons: {
    icon: "/assets/favicon.svg",
  },
  openGraph: {
    title: "Nerissa — Your practice. Your AI workforce.",
    description:
      "An operating system built for advocates. Coordinate specialized AI agents for case organization, drafting, legal research, and document intelligence.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <meta name="theme-color" content="#111111" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,400,0,0&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
