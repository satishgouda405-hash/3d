import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const renderCallbacks = new Set<() => void>();
let lenisInstance: Lenis | null = null;

export function getLenis() {
  return lenisInstance;
}

export function addRenderCallback(fn: () => void) {
  renderCallbacks.add(fn);
  return () => renderCallbacks.delete(fn);
}

export function useLenis() {
  const velocityRef = useRef(0);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });
    lenisInstance = lenis;

    lenis.on('scroll', (e: { velocity: number }) => {
      velocityRef.current = e.velocity;
      ScrollTrigger.update();
    });

    function raf(time: number) {
      lenis.raf(time);
      renderCallbacks.forEach((fn) => fn());
      requestAnimationFrame(raf);
    }
    const id = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  return { velocityRef };
}
