"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RotateCcw } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-paper flex items-center justify-center px-4 py-24 text-ink">
      <div className="max-w-md text-center space-y-5">
        <div className="inline-flex items-center gap-2 rounded border border-danger/30 bg-danger-soft px-2.5 py-1 text-xs font-semibold text-danger-ink">
          <AlertCircle className="h-3.5 w-3.5" />
          <span>Unexpected error</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Something went wrong
        </h1>
        <p className="text-sm leading-relaxed text-muted">
          The page could not be loaded. Please try again, or return to the
          homepage.
        </p>
        <div className="flex flex-col items-center justify-center gap-2 pt-2 sm:flex-row">
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2 text-xs font-semibold text-paper transition-colors hover:bg-brand-strong"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Try again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md border border-line bg-surface-2 px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand/40"
          >
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
