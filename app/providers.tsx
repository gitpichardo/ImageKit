'use client';

import { ImageKitProvider } from '@imagekit/next';
import { imagekitConfig } from '@/lib/imagekit';

/**
 * Application providers wrapper.
 * Configures ImageKit context for all child components.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ImageKitProvider 
      urlEndpoint={imagekitConfig.urlEndpoint}
      transformationPosition="query"
    >
      {children}
    </ImageKitProvider>
  );
}
