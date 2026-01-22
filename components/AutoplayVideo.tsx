'use client';

import { useRef, useEffect, useState } from 'react';
import { Video } from '@imagekit/next';
import { useSafariAutoplay } from '@/hooks/useSafariAutoplay';
import { getThumbnailPath, buildImageKitUrl, Transformation } from '@/lib/imagekit';

interface AutoplayVideoProps {
  /** Video path in ImageKit (e.g., '/hero.mp4') */
  path: string;
  /** ImageKit transformations */
  transformation?: Transformation;
  /** Poster image path (defaults to auto-generated thumbnail) */
  poster?: string;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Production-ready autoplay video component with Safari fix.
 * 
 * Features:
 * - Fixes React muted attribute bug for Safari
 * - Graceful fallback when autoplay is blocked
 * - iOS playsInline support
 * - ImageKit optimization via transformations
 * 
 * @example
 * <AutoplayVideo
 *   path="/hero.mp4"
 *   transformation={TRANSFORMATIONS.optimized}
 *   className="w-full h-full object-cover"
 * />
 */
export function AutoplayVideo({
  path,
  transformation,
  poster,
  className = '',
}: AutoplayVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isBlocked, setIsBlocked] = useState(false);

  // Apply Safari muted attribute fix
  useSafariAutoplay(containerRef);

  // Poster fallback
  const posterPath = poster || getThumbnailPath(path);
  const posterUrl = buildImageKitUrl(posterPath);

  // Attempt autoplay on mount
  useEffect(() => {
    const video = containerRef.current?.querySelector('video');
    if (!video) return;

    const playPromise = video.play();
    playPromise?.catch(() => setIsBlocked(true));
  }, []);

  // Fallback: Show poster if autoplay is blocked
  if (isBlocked) {
    return (
      <img
        src={posterUrl}
        alt="Video poster"
        className={className}
      />
    );
  }

  return (
    <div ref={containerRef} className={className}>
      <Video
        src={path}
        transformation={transformation}
        playsInline
        loop
        muted
        preload="auto"
        className="h-full w-full object-cover"
      />
    </div>
  );
}
