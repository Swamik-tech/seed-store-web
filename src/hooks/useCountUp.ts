import { useEffect, useRef, useState } from 'react';
import { getDeviceProfile } from '../utils/deviceProfile';

export function useCountUp(target: number, durationMs = 950) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [value, setValue] = useState<number>(() =>
    typeof window !== 'undefined' && getDeviceProfile().reducedMotion ? target : 0
  );
  const started = useRef(false);

  useEffect(() => {
    if (getDeviceProfile().reducedMotion) {
      setValue(target);
      return;
    }
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const run = () => {
      if (started.current) return;
      started.current = true;
      const startTime = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - startTime) / durationMs);
        // easeOutCubic
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(eased * target));
        if (progress < 1) rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [target, durationMs]);

  return { ref, value };
}
