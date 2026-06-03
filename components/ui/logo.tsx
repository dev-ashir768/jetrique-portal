"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  // "full" = full wordmark, "icon" = just the h-mark icon (not available as separate file, so use full)
  variant?: "full" | "collapsed";
  className?: string;
  height?: number;
}

/**
 * Theme-aware logo component.
 * - Light mode → logo-dark.svg (dark text on light background)
 * - Dark mode  → logo-light.svg (white text on dark background)
 * Uses suppressHydrationWarning via mounted guard to prevent SSR mismatch.
 */
export function Logo({ variant = "full", className, height = 28 }: LogoProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  // Before mount (SSR) show a placeholder to avoid layout shift
  if (!mounted) {
    return (
      <div
        className={cn("animate-pulse rounded bg-muted", className)}
        style={{ height, width: height * 5.67 }}
      />
    );
  }

  const isDark = resolvedTheme === "dark";
  const srcFull = isDark
    ? "/logos/Jetrique-Final-Logo.png" // white text for dark bg
    : "/logos/Jetrique-Final-Logo.png"; // dark text for light bg

    const srcCollapsed = isDark
    ? "/logos/Jetrique-Final-Logo.png" // white text for dark bg
    : "/logos/Jetrique-Final-Logo.png"; // dark text for light bg

  // Calculate width from the SVG viewBox aspect ratio (721.73 × 127.33 ≈ 5.67:1)
  const aspectRatio = 721.73 / 127.33;
  const width = Math.round(height * aspectRatio);

  if (variant === "collapsed") {
    return (
      <Image
        src={srcCollapsed}
        alt="herank"
        width={height}
        height={height}
        priority
        className={cn("shrink-0", className)}
        style={{ width: height, height }}
      />
    );
  }

  return (
    <Image
      src={srcFull}
      alt="herank"
      width={width}
      height={height}
      priority
      className={cn("shrink-0", className)}
      style={{ height, width: "auto" }}
    />
  );
}
