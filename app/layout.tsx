import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ananya Sharma | Data Engineer Portfolio",
  description:
    "Data engineer focused on data modeling, ETL, warehousing, and PySpark/MongoDB pipelines with strong communication skills.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Ananya Sharma | Data Engineer Portfolio",
    description:
      "Data engineer focused on data modeling, ETL, warehousing, and PySpark/MongoDB pipelines with strong communication skills.",
    url: "https://example.com",
    siteName: "Ananya Sharma Portfolio",
    images: [
      {
        url: "https://example.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Preview of Ananya Sharma's portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ananya Sharma | Data Engineer Portfolio",
    description:
      "Data engineer focused on data modeling, ETL, warehousing, and PySpark/MongoDB pipelines with strong communication skills.",
    images: ["https://example.com/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-background">
      <body className={inter.className}>
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}

