"use client";

import Image from "next/image";
import { useState } from "react";

// Wraps next/image and shows a simple placeholder if the image fails to load
// (e.g. art for a new Town Hall level or hero that you haven't added yet).
export default function SafeImage({ src, alt, fallback = null, ...props }) {
  // Remember *which* src failed, so a new src gets a fresh attempt.
  const [failedSrc, setFailedSrc] = useState(null);

  if (failedSrc === src) {
    return (
      fallback ?? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full items-center justify-center rounded-lg bg-black/20 text-sm font-black text-slate-400"
        >
          {alt?.charAt(0) ?? "?"}
        </div>
      )
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      onError={() => setFailedSrc(src)}
      {...props}
    />
  );
}
