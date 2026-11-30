import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';

export interface DemoVideoSource {
  src: string;
  poster: string;
  width: number;
  height: number;
}

interface DemoVideoProps {
  /** Names the clip for screen readers, e.g. "Live FFT". */
  title: string;
  desktop: DemoVideoSource;
  /** Optional portrait clip for phones. */
  mobile?: DemoVideoSource;
  caption: ReactNode;
  mobileCaption?: ReactNode;
  /** Never starts by itself, on any device. */
  manual?: boolean;
}

const PHONE = '(max-width: 767px)';
// Only these visitors get automatic playback; everyone else starts the clip with a tap or click.
const AUTOPLAY =
  '(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
  );
}

type FullscreenVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

/** The clip that is playing now; starting another one pauses it. */
let playing: HTMLVideoElement | null = null;

/** Short silent clip: loads near the viewport, plays once while visible, then offers Replay. */
export function DemoVideo({ title, desktop, mobile, caption, mobileCaption, manual = false }: DemoVideoProps) {
  const isPhone = useMediaQuery(PHONE);
  const autoplay = useMediaQuery(AUTOPLAY) && !manual;
  const clip = isPhone && mobile ? mobile : desktop;

  const frameRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  /** Set when the visitor pauses, or the clip ends: scrolling must not restart it. */
  const holdRef = useRef(false);

  const [near, setNear] = useState(false);
  const [state, setState] = useState<'idle' | 'playing' | 'ended'>('idle');
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    holdRef.current = false;
    setState('idle');
    setFailed(false);
  }, [clip.src]);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || near) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setNear(true),
      { rootMargin: '500px 0px' },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, [near]);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || !near) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (!video) return;
        if (entry.intersectionRatio >= 0.6) {
          if (autoplay && !holdRef.current) video.play().catch(() => {});
        } else if (!document.fullscreenElement) {
          video.pause();
        }
      },
      { threshold: [0, 0.6] },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, [near, autoplay, clip.src]);

  useEffect(
    () => () => {
      if (playing === videoRef.current) playing = null;
    },
    [],
  );

  useEffect(() => {
    // Native controls in full screen, so phones can pause and leave it.
    const onChange = () => {
      const video = videoRef.current;
      if (video) video.controls = document.fullscreenElement === video;
    };
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const start = () => {
    const video = videoRef.current as FullscreenVideo | null;
    if (!video) return;
    holdRef.current = false;
    video.play().catch(() => {});
    if (!isPhone) return;
    // Phones open the clip full screen, where it can be rotated; it plays inline if that fails.
    if (video.requestFullscreen) video.requestFullscreen().catch(() => {});
    else video.webkitEnterFullscreen?.();
  };

  const toggle = () => {
    if (state === 'playing') {
      holdRef.current = true;
      videoRef.current?.pause();
    } else {
      start();
    }
  };

  const action = state === 'playing' ? 'Pause' : state === 'ended' ? 'Replay' : 'Play';
  const ActionIcon = state === 'playing' ? Pause : state === 'ended' ? RotateCcw : Play;

  return (
    <figure className="rounded-xl overflow-hidden border border-neutral-200 bg-white shadow-sm">
      <div
        ref={frameRef}
        className="relative bg-neutral-100"
        style={{ aspectRatio: `${clip.width} / ${clip.height}` }}
      >
        {failed ? (
          <img src={clip.poster} alt={title} className="absolute inset-0 w-full h-full object-contain" />
        ) : (
          <video
            key={clip.src}
            ref={videoRef}
            src={near ? clip.src : undefined}
            poster={near ? clip.poster : undefined}
            preload={near && autoplay ? 'auto' : 'none'}
            muted
            playsInline
            disablePictureInPicture
            aria-label={title}
            className="absolute inset-0 w-full h-full object-contain"
            onPlay={(e) => {
              if (playing && playing !== e.currentTarget) playing.pause();
              playing = e.currentTarget;
              setState('playing');
            }}
            onPause={(e) => {
              if (playing === e.currentTarget) playing = null;
              if (!e.currentTarget.ended) setState('idle');
            }}
            onEnded={(e) => {
              if (playing === e.currentTarget) playing = null;
              holdRef.current = true;
              setState('ended');
            }}
            onError={() => near && setFailed(true)}
          />
        )}
        {!failed && !autoplay && state !== 'playing' && (
          <button
            type="button"
            onClick={start}
            aria-label={`${action} video: ${title}`}
            className="absolute inset-0 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#f37421]"
          >
            <span className="flex size-14 items-center justify-center rounded-full bg-[#f37421] text-white shadow-md">
              <ActionIcon className="size-6" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="flex items-center justify-between gap-4 px-4 py-2 border-t border-neutral-200 bg-white text-xs sm:text-sm text-neutral-600">
        <span>{isPhone && mobile && mobileCaption ? mobileCaption : caption}</span>
        {!failed && (
          <button
            type="button"
            onClick={toggle}
            aria-label={`${action} video: ${title}`}
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md px-2 font-semibold text-[#111315] hover:text-[#f37421] focus-visible:outline-2 focus-visible:outline-[#f37421] cursor-pointer"
          >
            <ActionIcon className="size-4 text-[#f37421]" aria-hidden="true" />
            {action}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
