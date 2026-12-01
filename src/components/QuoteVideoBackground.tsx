import { useEffect, useRef } from 'react';
import { DYNADAQ_IMAGES } from '../data/dynadaqData';

export function QuoteVideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const updatePlayback = () => {
      if (visible && !reducedMotion.matches) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });

    observer.observe(video);
    reducedMotion.addEventListener('change', updatePlayback);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener('change', updatePlayback);
      video.pause();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={DYNADAQ_IMAGES.showcaseVideo}
      poster={DYNADAQ_IMAGES.videoThumb}
      preload="none"
      loop
      muted
      playsInline
      disablePictureInPicture
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full select-none object-cover opacity-55"
    />
  );
}
