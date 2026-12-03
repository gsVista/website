import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass, Layers } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-paper flex flex-col text-ink">
      <Navbar />

      <main
        id="main-content"
        className="flex-1 flex items-center justify-center px-4 py-24"
      >
        <div className="max-w-lg text-center space-y-5">
          <div className="inline-flex items-center gap-2 rounded border border-brand/30 bg-brand-soft/60 px-2.5 py-1 text-xs font-semibold text-brand-strong">
            <Compass className="h-3.5 w-3.5" />
            <span>404 &mdash; Off the map</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-4xl">
            This page could not be found
          </h1>
          <p className="text-sm leading-relaxed text-muted">
            The page may have moved, or the link may be out of date. Head back
            to the homepage or browse our geospatial case studies.
          </p>
          <div className="flex flex-col items-center justify-center gap-2 pt-2 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2 text-xs font-semibold text-paper transition-colors hover:bg-brand-strong"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to home</span>
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-md border border-line bg-surface-2 px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand/40"
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Browse projects</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
