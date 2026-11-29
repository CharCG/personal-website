'use client';

import { useEffect, useRef } from 'react';
import { FaLocationDot } from 'react-icons/fa6';

type GlobeColor = [number, number, number];

const jakartaLocation: [number, number] = [-6.2088, 106.8456];

function readThemeColor(name: string, fallback: GlobeColor): GlobeColor {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const match = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(value);

  if (!match) return fallback;

  return [
    Number.parseInt(match[1], 16) / 255,
    Number.parseInt(match[2], 16) / 255,
    Number.parseInt(match[3], 16) / 255,
  ];
}

export function GlobeCard() {
  const globeContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = globeContainerRef.current;
    if (!container) return;

    let isDisposed = false;
    let isInitialized = false;
    let cleanupGlobe: (() => void) | undefined;

    const mountGlobe = async () => {
      if (isInitialized || isDisposed) return;
      isInitialized = true;

      const { default: createGlobe } = await import('cobe');
      if (isDisposed || !globeContainerRef.current) return;

      const canvas = document.createElement('canvas');
      canvas.className = 'block h-full w-full';
      canvas.setAttribute('aria-hidden', 'true');
      container.append(canvas);

      let phi = 2.85;
      let theta = -0.5;

      const devicePixelRatio = Math.min(window.devicePixelRatio, 2);
      const initialSize = Math.max(container.offsetWidth, 1);

      const globe = createGlobe(canvas, {
        width: initialSize,
        height: initialSize,
        devicePixelRatio,
        phi,
        theta,
        dark: 1,
        diffuse: 1.2,
        scale: 1,
        mapSamples: 16000,
        mapBrightness: 4,
        baseColor: readThemeColor('--muted-foreground', [0.35, 0.38, 0.43]),
        markerColor: readThemeColor('--surface', [1, 1, 1]),
        glowColor: readThemeColor('--secondary', [0.95, 0.96, 0.97]),
        markers: [{ location: jakartaLocation, size: 0.08, id: 'indonesia' }],
      });

      let animationFrame = 0;
      const renderOnce = () => {
        animationFrame = 0;
        if (isDisposed || document.hidden) return;
        globe.update({ phi, theta });
      };
      const requestRender = () => {
        if (!animationFrame && !document.hidden) {
          animationFrame = window.requestAnimationFrame(renderOnce);
        }
      };

      const resizeObserver = new ResizeObserver(([entry]) => {
        const size = Math.max(Math.round(entry.contentRect.width), 1);
        globe.update({ width: size, height: size, phi, theta });
      });

      let activePointer: number | null = null;
      let pointerStartX = 0;
      let pointerStartY = 0;
      let pointerStartPhi = phi;
      let pointerStartTheta = theta;

      const resetPointer = () => {
        activePointer = null;
      };

      const handlePointerDown = (event: PointerEvent) => {
        activePointer = event.pointerId;
        pointerStartX = event.clientX;
        pointerStartY = event.clientY;
        pointerStartPhi = phi;
        pointerStartTheta = theta;
        container.setPointerCapture(event.pointerId);
      };

      const handlePointerMove = (event: PointerEvent) => {
        if (event.pointerId !== activePointer) return;

        const size = Math.max(container.offsetWidth, 1);
        phi = pointerStartPhi + ((event.clientX - pointerStartX) / size) * Math.PI;
        theta = Math.min(Math.max(pointerStartTheta + ((event.clientY - pointerStartY) / size) * Math.PI, -1.2), 1.2);
        requestRender();
      };

      const handlePointerEnd = (event: PointerEvent) => {
        if (event.pointerId !== activePointer) return;
        if (container.hasPointerCapture(event.pointerId)) container.releasePointerCapture(event.pointerId);
        activePointer = null;
      };

      const handleKeyDown = (event: KeyboardEvent) => {
        const rotationStep = 0.1;

        if (event.key === 'ArrowLeft') phi -= rotationStep;
        else if (event.key === 'ArrowRight') phi += rotationStep;
        else if (event.key === 'ArrowUp') theta = Math.max(theta - rotationStep, -1.2);
        else if (event.key === 'ArrowDown') theta = Math.min(theta + rotationStep, 1.2);
        else return;

        event.preventDefault();
        requestRender();
      };

      const handleVisibilityChange = () => {
        if (!document.hidden) requestRender();
      };

      resizeObserver.observe(container);
      document.addEventListener('visibilitychange', handleVisibilityChange);
      container.addEventListener('pointerdown', handlePointerDown);
      container.addEventListener('pointermove', handlePointerMove);
      container.addEventListener('pointerup', handlePointerEnd);
      container.addEventListener('pointercancel', handlePointerEnd);
      container.addEventListener('lostpointercapture', resetPointer);
      window.addEventListener('blur', resetPointer);
      container.addEventListener('keydown', handleKeyDown);

      requestRender();

      cleanupGlobe = () => {
        window.cancelAnimationFrame(animationFrame);
        resizeObserver.disconnect();
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        container.removeEventListener('pointerdown', handlePointerDown);
        container.removeEventListener('pointermove', handlePointerMove);
        container.removeEventListener('pointerup', handlePointerEnd);
        container.removeEventListener('pointercancel', handlePointerEnd);
        container.removeEventListener('lostpointercapture', resetPointer);
        window.removeEventListener('blur', resetPointer);
        container.removeEventListener('keydown', handleKeyDown);
        globe.destroy();
        container.replaceChildren();
      };
    };

    const lazyObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          lazyObserver.disconnect();
          void mountGlobe();
        }
      },
      { rootMargin: '200px' },
    );

    lazyObserver.observe(container);

    return () => {
      isDisposed = true;
      lazyObserver.disconnect();
      cleanupGlobe?.();
    };
  }, []);

  return (
    <article className="relative flex h-full min-h-80 flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-6">
      <div className="relative z-10 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Based In</p>
          <h2 className="mt-2 text-xl font-semibold tracking-[-0.03em] md:text-2xl">Jakarta, Indonesia</h2>
        </div>
        <FaLocationDot className="h-6 w-6 shrink-0 text-primary md:h-8 md:w-8" aria-hidden="true" />
      </div>

      <div className="relative mx-auto mt-4 aspect-square w-full max-w-64 px-4 sm:max-w-xs sm:px-0">
        <div
          ref={globeContainerRef}
          className="h-full w-full touch-none cursor-grab rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground active:cursor-grabbing"
          aria-label="Interactive globe centered on Jakarta, Indonesia. Drag or use the arrow keys to rotate."
          aria-roledescription="interactive globe"
          role="application"
          tabIndex={0}
        />
        <span className="globe-marker-label pointer-events-none rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold">
          Indonesia
        </span>
      </div>

      <p className="relative z-10 mt-4 text-center text-xs text-muted-foreground">Drag or use arrow keys to explore</p>
    </article>
  );
}
