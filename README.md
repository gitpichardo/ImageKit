# Next.js Video Autoplay Demo

A Next.js 14 demo showing production-ready autoplay video components that work in Safari, iOS, and all modern browsers. Uses ImageKit for video optimization.

## What it does

- Fixes the React muted attribute bug that blocks autoplay in Safari
- Uses `playsInline` to prevent iOS fullscreen hijacking
- Plays videos on scroll, pauses when hidden
- Reduces 64MB videos to under 1MB with ImageKit transformations

## Quickstart

```bash
git clone https://github.com/imagekit-samples/nextjs-video-autoplay.git
cd nextjs-video-autoplay
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You'll see three demo patterns: 
- hero background video
- scroll-triggered video playback
- before/after optimization comparison

## Use your own ImageKit account

To use your own videos and account:

1. [Sign up for ImageKit for free](https://imagekit.io/registration)
2. Create `.env.local` in the project root:

```
NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/YOUR_IMAGEKIT_ID
```

3. Update `DEMO_VIDEO_PATH` in `lib/imagekit.ts` to point to your video.

## Transformations

| Parameter | Effect |
| --- | --- |
| `w-1280` | Resize to 1280px width |
| `q-50` | 50% quality |
| `ac-none` | Strip audio (required for autoplay) |

## Notes

- The Safari fix is in `hooks/useSafariAutoplay.ts`. It manually sets the `muted` attribute on the DOM element since React's `muted` prop doesn't work reliably in Safari.
- All videos use the `ac-none` transformation to strip audio tracks. This guarantees browsers treat the video as silent.
- The `ScrollVideo` component uses `react-intersection-observer` to play/pause based on visibility.

## About

This repository accompanies the blog post: [How to Fix Next.js Video Autoplay](https://www.notion.so/How-to-Fix-Next-js-Video-Autoplay-in-Safari-2f0eae1ec49580639f23f2716f98aa0d?source=copy_link)
