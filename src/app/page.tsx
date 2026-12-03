import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import InteractiveMapSection from "@/components/sections/InteractiveMapSection";
import ProductsSolutionsSection from "@/components/sections/ProductsSolutionsSection";
import ReviewsSection from "@/components/sections/ReviewsSection";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "gsVista",
  url: "https://www.gsvista.com",
  logo: "https://www.gsvista.com/icon.svg",
  image: "https://www.gsvista.com/opengraph-image",
  description:
    "Geospatial consultancy delivering satellite remote sensing, coastal flood vulnerability modeling, precision agriculture NDVI, and environmental spatial analysis from Lagos, Nigeria.",
  email: "info@gsvista.com",
  telephone: "+2349014564547",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ajayi-apata estate",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  areaServed: ["Lagos", "Nigeria", "West Africa"],
  knowsAbout: [
    "Geographic Information Systems",
    "Satellite remote sensing",
    "Flood risk modeling",
    "Precision agriculture",
    "Land use and land cover analysis",
    "Spatial data analysis",
  ],
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-paper flex flex-col text-ink selection:bg-brand selection:text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {/* Hero Section */}
        <HeroSection />

        {/* Interactive Map Showcase */}
        <InteractiveMapSection />

        {/* Services & Capabilities */}
        <ProductsSolutionsSection />

        {/* Client & Partner Statements */}
        <ReviewsSection />

        {/* About Company & Credentials */}
        <AboutSection />

        {/* Contact & Scope Submission */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
