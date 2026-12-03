"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";

const InteractiveMap = dynamic(() => import("./InteractiveMap"), {
  ssr: false,
  loading: () => <MapSkeleton />,
});

function MapSkeleton() {
  return (
    <div
      className="relative h-[580px] w-full overflow-hidden rounded-xl border border-line/80 bg-surface-2"
      role="status"
      aria-label="Loading interactive map"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(37,99,235,0.08),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(37,99,235,0.06),transparent_50%)]" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted">
        <Loader2 className="h-5 w-5 animate-spin" />
        <span className="text-xs font-medium">Loading interactive map…</span>
      </div>
    </div>
  );
}

/**
 * Defers downloading MapLibre until the map is close to the viewport, keeping
 * the initial homepage bundle smaller.
 */
export default function LazyInteractiveMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef}>
      {shouldLoad ? <InteractiveMap /> : <MapSkeleton />}
    </div>
  );
}
