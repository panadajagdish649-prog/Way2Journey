import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Way 2 Journey — Visas, Tours & Corporate Travel from Bangalore",
  description:
    "Way 2 Journey India Pvt Ltd — visa assistance, holiday packages, Umrah & Hajj, and corporate travel. Trusted since 2009. 4.5★ on Justdial.",
  authors: [{ name: "Way 2 Journey India Pvt Ltd" }],
  openGraph: {
    title: "Way 2 Journey — Visas, Tours & Corporate Travel from Bangalore",
    description:
      "Visa assistance, holiday packages, Umrah & Hajj, and corporate travel — privately curated from Bangalore since 2009.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600&family=Inter:wght@300;400;500;600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
