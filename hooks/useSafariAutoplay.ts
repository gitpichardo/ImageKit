import { useEffect, RefObject } from 'react';

/**
 * Fixes the Safari autoplay bug where React's `muted` prop 
 * doesn't set the HTML attribute in the DOM.
 * 
 * Safari checks for the presence of the `muted` HTML attribute (not the property)
 * when deciding whether to allow autoplay. React only sets the JavaScript property,
 * causing autoplay to fail in Safari.
 * 
 * @param containerRef - Ref to a container element that contains the video
 * 
 * @example
 * const containerRef = useRef<HTMLDivElement>(null);
 * useSafariAutoplay(containerRef);
 */
export function useSafariAutoplay(
  containerRef: RefObject<HTMLDivElement | null>
): void {
  useEffect(() => {
    const video = containerRef.current?.querySelector('video');
    if (!video) return;

    // Force the muted attribute into the DOM for Safari
    video.setAttribute('muted', '');
    video.muted = true;
  }, [containerRef]);
}
