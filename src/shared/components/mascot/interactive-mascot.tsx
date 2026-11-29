'use client';

import { useEffect, useRef } from 'react';

type InteractiveMascotProps = {
  className?: string;
};

export function InteractiveMascot({ className = '' }: InteractiveMascotProps) {
  const mascotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mascot = mascotRef.current;
    if (!mascot) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const eyeGraphics = mascot.querySelectorAll<HTMLElement>('.interactive-mascot-eye-graphic');
    let animationFrame = 0;
    let previousFrameTime = 0;
    let nextBlinkTimer = 0;
    let secondBlinkTimer = 0;
    let idleTimer = 0;
    let lastActivityTime = performance.now();
    let isSleeping = false;
    let isVisible = true;
    let blinkAnimations: Animation[] = [];
    let cachedBounds = mascot.getBoundingClientRect();
    const idleDelay = 10_000;

    const motion = {
      eyeX: 0,
      eyeY: 0,
      eyeVelocityX: 0,
      eyeVelocityY: 0,
      bodyX: 0,
      bodyY: 0,
      bodyRotation: 0,
      bodyVelocityX: 0,
      bodyVelocityY: 0,
      bodyRotationVelocity: 0,
      targetEyeX: 0,
      targetEyeY: 0,
      targetBodyX: 0,
      targetBodyY: 0,
      targetBodyRotation: 0,
    };

    const refreshBounds = () => {
      cachedBounds = mascot.getBoundingClientRect();
    };

    const setMascotMotion = () => {
      mascot.style.setProperty('--mascot-eye-x', `${motion.eyeX.toFixed(2)}px`);
      mascot.style.setProperty('--mascot-eye-y', `${motion.eyeY.toFixed(2)}px`);
      mascot.style.setProperty('--mascot-body-x', `${motion.bodyX.toFixed(2)}px`);
      mascot.style.setProperty('--mascot-body-y', `${motion.bodyY.toFixed(2)}px`);
      mascot.style.setProperty('--mascot-body-rotation', `${motion.bodyRotation.toFixed(2)}deg`);
    };

    const stepSpring = (
      position: number,
      velocity: number,
      target: number,
      stiffness: number,
      damping: number,
      deltaTime: number,
    ) => {
      const acceleration = (target - position) * stiffness - velocity * damping;
      const nextVelocity = velocity + acceleration * deltaTime;

      return {
        position: position + nextVelocity * deltaTime,
        velocity: nextVelocity,
      };
    };

    const isSettled = () =>
      Math.abs(motion.targetEyeX - motion.eyeX) < 0.02 &&
      Math.abs(motion.targetEyeY - motion.eyeY) < 0.02 &&
      Math.abs(motion.eyeVelocityX) < 0.02 &&
      Math.abs(motion.eyeVelocityY) < 0.02 &&
      Math.abs(motion.targetBodyX - motion.bodyX) < 0.02 &&
      Math.abs(motion.targetBodyY - motion.bodyY) < 0.02 &&
      Math.abs(motion.targetBodyRotation - motion.bodyRotation) < 0.02 &&
      Math.abs(motion.bodyVelocityX) < 0.02 &&
      Math.abs(motion.bodyVelocityY) < 0.02 &&
      Math.abs(motion.bodyRotationVelocity) < 0.02;

    const animateMotion = (time: number) => {
      if (!isVisible) {
        animationFrame = 0;
        previousFrameTime = 0;
        return;
      }

      const deltaTime = previousFrameTime ? Math.min((time - previousFrameTime) / 1000, 0.032) : 1 / 60;
      previousFrameTime = time;

      const eyeX = stepSpring(motion.eyeX, motion.eyeVelocityX, motion.targetEyeX, 130, 16, deltaTime);
      const eyeY = stepSpring(motion.eyeY, motion.eyeVelocityY, motion.targetEyeY, 130, 16, deltaTime);
      const bodyX = stepSpring(motion.bodyX, motion.bodyVelocityX, motion.targetBodyX, 72, 13, deltaTime);
      const bodyY = stepSpring(motion.bodyY, motion.bodyVelocityY, motion.targetBodyY, 72, 13, deltaTime);
      const bodyRotation = stepSpring(
        motion.bodyRotation,
        motion.bodyRotationVelocity,
        motion.targetBodyRotation,
        64,
        12,
        deltaTime,
      );

      motion.eyeX = eyeX.position;
      motion.eyeY = eyeY.position;
      motion.eyeVelocityX = eyeX.velocity;
      motion.eyeVelocityY = eyeY.velocity;
      motion.bodyX = bodyX.position;
      motion.bodyY = bodyY.position;
      motion.bodyVelocityX = bodyX.velocity;
      motion.bodyVelocityY = bodyY.velocity;
      motion.bodyRotation = bodyRotation.position;
      motion.bodyRotationVelocity = bodyRotation.velocity;
      setMascotMotion();

      if (!isSettled()) {
        animationFrame = requestAnimationFrame(animateMotion);
      } else {
        animationFrame = 0;
        previousFrameTime = 0;
      }
    };

    const startMotion = () => {
      if (!animationFrame && isVisible && !reducedMotion.matches) {
        animationFrame = requestAnimationFrame(animateMotion);
      }
    };

    const resetMascot = () => {
      motion.targetEyeX = 0;
      motion.targetEyeY = 0;
      motion.targetBodyX = 0;
      motion.targetBodyY = 0;
      motion.targetBodyRotation = 0;
      startMotion();
    };

    const followPointer = (event: PointerEvent) => {
      if (!isVisible) return;
      recordActivity();
      if (event.pointerType !== 'mouse' || reducedMotion.matches) return;

      const deltaX = event.clientX - (cachedBounds.left + cachedBounds.width / 2);
      const deltaY = event.clientY - (cachedBounds.top + cachedBounds.height / 2);
      const distance = Math.hypot(deltaX, deltaY);
      const strength = Math.min(distance / Math.max(cachedBounds.width * 0.55, 120), 1);
      const directionX = distance ? deltaX / distance : 0;
      const directionY = distance ? deltaY / distance : 0;

      motion.targetEyeX = directionX * strength * cachedBounds.width * 0.052;
      motion.targetEyeY = directionY * strength * cachedBounds.width * 0.032;
      motion.targetBodyX = directionX * strength * cachedBounds.width * 0.01;
      motion.targetBodyY = directionY * strength * cachedBounds.width * 0.006;
      motion.targetBodyRotation = directionX * strength * 2.4;
      startMotion();
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) resetMascot();
    };

    const blink = () => {
      if (!isVisible || reducedMotion.matches) return;
      blinkAnimations = Array.from(eyeGraphics, (eye) =>
        eye.animate(
          [{ transform: 'scaleY(1)' }, { transform: 'scaleY(0.08)', offset: 0.45 }, { transform: 'scaleY(1)' }],
          { duration: 200, easing: 'ease-in-out' },
        ),
      );
    };

    const handleMascotTap = () => {
      recordActivity();
      if (reducedMotion.matches) return;
      blink();
      motion.bodyVelocityY = -42;
      motion.bodyRotationVelocity = (Math.random() > 0.5 ? 1 : -1) * 18;
      startMotion();
    };

    const scheduleNextBlink = () => {
      if (!isVisible || reducedMotion.matches) return;

      const delay = 2600 + Math.random() * 4000;
      nextBlinkTimer = window.setTimeout(() => {
        blink();

        if (Math.random() < 0.35) {
          secondBlinkTimer = window.setTimeout(() => {
            blink();
            scheduleNextBlink();
          }, 260);
        } else {
          scheduleNextBlink();
        }
      }, delay);
    };

    const stopBlinking = () => {
      window.clearTimeout(nextBlinkTimer);
      window.clearTimeout(secondBlinkTimer);
      blinkAnimations.forEach((animation) => animation.cancel());
      blinkAnimations = [];
    };

    const enterSleep = () => {
      idleTimer = 0;
      if (!isVisible || reducedMotion.matches || isSleeping) return;

      isSleeping = true;
      mascot.dataset.sleeping = 'true';
      stopBlinking();
      resetMascot();
    };

    const checkIdle = () => {
      idleTimer = 0;
      if (!isVisible) return;
      const remainingTime = idleDelay - (performance.now() - lastActivityTime);

      if (remainingTime <= 0) {
        enterSleep();
      } else {
        idleTimer = window.setTimeout(checkIdle, remainingTime);
      }
    };

    const scheduleIdleCheck = () => {
      if (!idleTimer && isVisible && !reducedMotion.matches && !isSleeping) {
        idleTimer = window.setTimeout(checkIdle, idleDelay);
      }
    };

    function recordActivity() {
      if (!isVisible) return;
      lastActivityTime = performance.now();

      if (isSleeping) {
        isSleeping = false;
        mascot?.removeAttribute('data-sleeping');
        scheduleNextBlink();
      }

      scheduleIdleCheck();
    }

    const handleScroll = () => {
      if (!isVisible) return;
      refreshBounds();
      recordActivity();
    };

    const handleMotionPreference = () => {
      stopBlinking();
      window.clearTimeout(idleTimer);
      idleTimer = 0;
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      previousFrameTime = 0;

      if (reducedMotion.matches) {
        isSleeping = false;
        delete mascot.dataset.sleeping;
        Object.assign(motion, {
          eyeX: 0,
          eyeY: 0,
          eyeVelocityX: 0,
          eyeVelocityY: 0,
          bodyX: 0,
          bodyY: 0,
          bodyRotation: 0,
          bodyVelocityX: 0,
          bodyVelocityY: 0,
          bodyRotationVelocity: 0,
          targetEyeX: 0,
          targetEyeY: 0,
          targetBodyX: 0,
          targetBodyY: 0,
          targetBodyRotation: 0,
        });
        setMascotMotion();
      } else if (isVisible) {
        lastActivityTime = performance.now();
        scheduleNextBlink();
        scheduleIdleCheck();
      }
    };

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) {
        refreshBounds();
        if (!reducedMotion.matches) {
          lastActivityTime = performance.now();
          if (!isSleeping) scheduleNextBlink();
          scheduleIdleCheck();
        }
      } else {
        cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        previousFrameTime = 0;
        stopBlinking();
        window.clearTimeout(idleTimer);
        idleTimer = 0;
      }
    });

    const resizeObserver = new ResizeObserver(refreshBounds);

    visibilityObserver.observe(mascot);
    resizeObserver.observe(mascot);
    scheduleNextBlink();
    scheduleIdleCheck();

    mascot.addEventListener('pointerdown', handleMascotTap, { passive: true });
    window.addEventListener('pointermove', followPointer, { passive: true });
    window.addEventListener('pointerdown', recordActivity, { passive: true });
    window.addEventListener('keydown', recordActivity);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointerout', handlePointerOut, { passive: true });
    window.addEventListener('blur', resetMascot);
    reducedMotion.addEventListener('change', handleMotionPreference);

    return () => {
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrame);
      stopBlinking();
      window.clearTimeout(idleTimer);
      mascot.removeEventListener('pointerdown', handleMascotTap);
      window.removeEventListener('pointermove', followPointer);
      window.removeEventListener('pointerdown', recordActivity);
      window.removeEventListener('keydown', recordActivity);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointerout', handlePointerOut);
      window.removeEventListener('blur', resetMascot);
      reducedMotion.removeEventListener('change', handleMotionPreference);
    };
  }, []);

  return (
    <div ref={mascotRef} className={`interactive-mascot relative ${className}`} aria-hidden="true">
      <span className="interactive-mascot-sleep-indicator" aria-hidden="true">
        <span>Z</span>
        <span>z</span>
        <span>z</span>
      </span>

      <span className="interactive-mascot-breath">
        <span className="interactive-mascot-character">
          <svg viewBox="0 0 512 512" fill="none" className="h-full w-full" aria-hidden="true">
            <circle cx="256" cy="256" r="256" className="fill-primary" />
          </svg>

          <span className="interactive-mascot-eye interactive-mascot-eye-left">
            <span className="interactive-mascot-eye-graphic">
              <svg viewBox="0 0 64 104" fill="none" className="h-full w-full" aria-hidden="true">
                <rect width="64" height="104" rx="32" className="fill-primary-foreground" />
              </svg>
            </span>
          </span>

          <span className="interactive-mascot-eye interactive-mascot-eye-right">
            <span className="interactive-mascot-eye-graphic">
              <svg viewBox="0 0 64 104" fill="none" className="h-full w-full" aria-hidden="true">
                <rect width="64" height="104" rx="32" className="fill-primary-foreground" />
              </svg>
            </span>
          </span>
        </span>
      </span>
    </div>
  );
}
