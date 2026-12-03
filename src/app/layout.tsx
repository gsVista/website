import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.gsvista.com"),
  title: "gsVista | Geospatial Innovation, Science & Analysis",
  description:
    "Geospatial innovation, satellite remote sensing, coastal flood vulnerability modeling, precision agriculture NDVI, and environmental spatial analysis based in Lagos, Nigeria.",
  applicationName: "gsVista",
  keywords: [
    "gsVista",
    "Geospatial Science",
    "Remote Sensing Nigeria",
    "Lagos Flood Risk Analysis",
    "SAR Inundation Analysis",
    "NDVI Agriculture",
    "GIS Consultancy Lagos",
    "Spatial Analysis",
  ],
  authors: [{ name: "gsVista" }],
  creator: "gsVista",
  publisher: "gsVista",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "gsVista | Geospatial Innovation, Science & Analysis",
    description:
      "Geospatial innovation, satellite remote sensing, coastal flood modeling, and GIS analysis based in Lagos, Nigeria.",
    url: "/",
    siteName: "gsVista",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "gsVista | Geospatial Innovation, Science & Analysis",
    description:
      "Geospatial innovation, satellite remote sensing, coastal flood modeling, and GIS analysis based in Lagos, Nigeria.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          id="maplibre-css"
          rel="stylesheet"
          href="/maplibre/maplibre-gl.css"
        />
      </head>
      <body className="min-h-screen bg-paper text-ink antialiased selection:bg-brand selection:text-paper transition-colors duration-200">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-paper"
          >
            Skip to content
          </a>
          {children}
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
