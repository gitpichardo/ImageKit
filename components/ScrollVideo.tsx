'use client';

import { useEffect, useRef, useCallback } from 'react';
import { Video } from '@imagekit/next';
import { useInView } from 'react-intersection-observer';
import { useSafariAutoplay } from '@/hooks/useSafariAutoplay';
import { Transformation } from '@/lib/imagekit';

interface ScrollVideoProps {
  /** Video path in ImageKit */
  path: string;
  /** ImageKit transformations */
  transformation?: Transformation;
  /** Additional CSS classes */
  className?: string;
  /** Visibility threshold to trigger playback (0-1) */
  threshold?: number;
}

/**
 * Video that plays when scrolled into view and pauses when hidden.
 * 
 * Features:
 * - Plays when threshold % visible (default: 50%)
 * - Pauses when scrolled out of view
 * - Uses preload="none" for bandwidth efficiency
 * - Safari muted attribute fix
 * 
 * @example
 * <ScrollVideo
 *   path="/demo.mp4"
 *   transformation={TRANSFORMATIONS.optimized}
 *   threshold={0.5}
 *   className="w-full aspect-video"
 * />
 */
export function ScrollVideo({ 
  path, 
  transformation, 
  className,
  threshold = 0.5,
}: ScrollVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { ref: inViewRef, inView } = useInView({ threshold });

  // Merge refs
  const setRefs = useCallback((element: HTMLDivElement | null) => {
    containerRef.current = element;
    inViewRef(element);
  }, [inViewRef]);

  // Apply Safari muted attribute fix
  useSafariAutoplay(containerRef);

  // Play/pause based on visibility
  useEffect(() => {
    const video = containerRef.current?.querySelector('video');
    if (!video) return;

    if (inView) {
      // Load video if needed (preload="none")
      if (video.readyState === 0) video.load();
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [inView]);

  return (
    <div ref={setRefs} className={className}>
      <Video
        src={path}
        transformation={transformation}
        playsInline
        loop
        muted
        preload="none"
        className="h-full w-full object-cover"
      />
    </div>
  );
}
