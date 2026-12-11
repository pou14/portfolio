import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  ...(process.env.NEXT_PUBLIC_SITE_URL ? { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL) } : {}),
  title: "Poyi Ou | Systems, Security & Software",
  description: "Poyi Ou's projects and experience in cybersecurity, computer networking, systems, and software engineering.",
  openGraph: {
    title: "Poyi Ou | Systems, Security & Software",
    description: "Poyi Ou's projects and experience in cybersecurity, computer networking, systems, and software engineering.",
    type: "website",
    images: [{ url: process.env.NEXT_PUBLIC_SITE_URL ? `${process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")}/branding/logo.png` : "/branding/logo.png", width: 512, height: 512, alt: "Poyi Ou personal logo" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script>{`document.documentElement.dataset.initialSection = ["#projects", "#resume", "#skills"].includes(location.hash) ? location.hash.slice(1) : "home";`}</script>
      </head>
      <body>{children}</body>
    </html>
  );
}
