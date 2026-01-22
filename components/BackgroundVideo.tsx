'use client';

import { AutoplayVideo } from './AutoplayVideo';
import { Transformation } from '@/lib/imagekit';

interface BackgroundVideoProps {
  /** Video path in ImageKit */
  path: string;
  /** ImageKit transformations */
  transformation?: Transformation;
  /** Content to render over the video */
  children: React.ReactNode;
}

/**
 * Full-screen background video for hero sections.
 * 
 * Features:
 * - Full viewport coverage with object-cover
 * - Dark overlay for text readability
 * - Safari muted attribute fix
 * 
 * @example
 * <BackgroundVideo path="/hero.mp4" transformation={TRANSFORMATIONS.optimized}>
 *   <h1>Welcome</h1>
 * </BackgroundVideo>
 */
export function BackgroundVideo({ 
  path, 
  transformation,
  children,
}: BackgroundVideoProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Layer */}
      <div className="absolute inset-0 z-0">
        <AutoplayVideo
          path={path}
          transformation={transformation}
          className="h-full w-full"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 z-10 bg-black/50" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-20 h-full flex items-center justify-center">
        {children}
      </div>
    </section>
  );
}
