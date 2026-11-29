import React, {useCallback, useEffect, useRef, useState} from 'react';
import {ArrowDown, ArrowRight, Phone, ShieldCheck} from 'lucide-react';
import {COMPANY_INFO, PageId} from '../data/company';
import {HERO_FRAMES} from '../data/heroFrames';
import {WebGeometryOverlay} from './BrandMark';

interface HeroStoryProps {
  onNavigate: (page: PageId, hash?: string) => void;
  onSkipToServices: () => void;
}

const TOTAL_FRAMES = HERO_FRAMES.length;
const ANIMATION_END_PROGRESS = 0.8;
const TEXT_REVEAL_SPAN = 0.12;

function getMobileFocusX(frameProgress: number): number {
  // Smoothly track the focal subject on narrow portrait screens:
  // 0.0 -> 0.28: Jaydons Spider-Man truck cab & side branding (right-center)
  // 0.28 -> 0.65: Crane boom & glowing web tether shooting to stranded truck (left-center)
  // 0.65 -> 1.00: Pullback showing full recovery rig (balanced center-right)
  if (frameProgress < 0.28) {
    const t = frameProgress / 0.28;
    return 0.72 - t * 0.34;
  }
  if (frameProgress < 0.65) {
    const t = (frameProgress - 0.28) / 0.37;
    return 0.38 + t * 0.04;
  }
  const t = (frameProgress - 0.65) / 0.35;
  return 0.42 + t * 0.16;
}

function drawResponsiveFrame(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number,
  frameProgress: number,
) {
  if (!img.naturalWidth || !img.naturalHeight || !canvasWidth || !canvasHeight) {
    return;
  }

  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = canvasWidth / canvasHeight;

  let drawWidth = canvasWidth;
  let drawHeight = canvasHeight;
  let offsetX = 0;
  let offsetY = 0;

  if (canvasRatio > imgRatio) {
    drawWidth = canvasWidth;
    drawHeight = canvasWidth / imgRatio;
    offsetY = (canvasHeight - drawHeight) * 0.5;
  } else {
    drawHeight = canvasHeight;
    drawWidth = canvasHeight * imgRatio;
    const focusX = canvasRatio < 0.95 ? getMobileFocusX(frameProgress) : 0.5;
    offsetX = (canvasWidth - drawWidth) * focusX;
  }

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

export function HeroStory({onNavigate, onSkipToServices}: HeroStoryProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const heroScrimRef = useRef<HTMLDivElement | null>(null);
  const heroTextRef = useRef<HTMLDivElement | null>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null),
  );
  const currentFrameIndexRef = useRef<number>(0);
  const currentFrameProgressRef = useRef<number>(0);
  const targetProgressRef = useRef<number>(0);
  const smoothProgressRef = useRef<number>(0);
  const rafLoopRef = useRef<number | null>(null);
  const animationCompleteRef = useRef<boolean>(false);

  const [animationComplete, setAnimationComplete] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const findNearestLoadedFrame = useCallback(
    (targetIdx: number): HTMLImageElement | null => {
      const imgs = imagesRef.current;
      const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(targetIdx)));
      const exact = imgs[clamped];
      if (exact && exact.complete && exact.naturalWidth > 0) {
        return exact;
      }

      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = clamped - offset;
        if (prev >= 0) {
          const prevImg = imgs[prev];
          if (prevImg && prevImg.complete && prevImg.naturalWidth > 0) {
            return prevImg;
          }
        }
        const next = clamped + offset;
        if (next < TOTAL_FRAMES) {
          const nextImg = imgs[next];
          if (nextImg && nextImg.complete && nextImg.naturalWidth > 0) {
            return nextImg;
          }
        }
      }
      return null;
    },
    [],
  );

  const renderFrame = useCallback(
    (frameIndex: number, frameProgress: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const img = findNearestLoadedFrame(frameIndex);
      if (!img) return;

      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetWidth = Math.round(rect.width * dpr);
      const targetHeight = Math.round(rect.height * dpr);

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      drawResponsiveFrame(ctx, img, canvas.width, canvas.height, frameProgress);
    },
    [findNearestLoadedFrame],
  );

  const applyVisualState = useCallback(
    (progress: number) => {
      const clamped = Math.max(0, Math.min(1, progress));
      const frameProgress = Math.min(1, clamped / ANIMATION_END_PROGRESS);
      const frameIdx = Math.round(frameProgress * (TOTAL_FRAMES - 1));

      currentFrameIndexRef.current = frameIdx;
      currentFrameProgressRef.current = frameProgress;
      renderFrame(frameIdx, frameProgress);

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${clamped})`;
      }

      const reveal = Math.max(
        0,
        Math.min(1, (clamped - ANIMATION_END_PROGRESS) / TEXT_REVEAL_SPAN),
      );

      if (heroScrimRef.current) {
        heroScrimRef.current.style.opacity = String(reveal);
      }

      if (heroTextRef.current) {
        heroTextRef.current.style.opacity = String(reveal);
        heroTextRef.current.style.transform = `translate3d(0, ${(1 - reveal) * 28}px, 0)`;
        heroTextRef.current.style.pointerEvents = reveal > 0.35 ? 'auto' : 'none';
      }

      const isDone = clamped >= ANIMATION_END_PROGRESS;
      if (animationCompleteRef.current !== isDone) {
        animationCompleteRef.current = isDone;
        setAnimationComplete(isDone);
      }
    },
    [renderFrame],
  );

  // Progressive keyframe-first preloading for all 300 sequence JPGs
  useEffect(() => {
    let cancelled = false;

    const loadFrame = (index: number): Promise<void> => {
      if (cancelled) return Promise.resolve();
      const existing = imagesRef.current[index];
      if (existing && existing.complete) {
        return Promise.resolve();
      }

      return new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = HERO_FRAMES[index];
        img.onload = () => {
          if (cancelled) return;
          imagesRef.current[index] = img;
          if (
            index === 0 ||
            index === TOTAL_FRAMES - 1 ||
            Math.abs(index - currentFrameIndexRef.current) <= 4
          ) {
            renderFrame(
              currentFrameIndexRef.current,
              currentFrameProgressRef.current,
            );
          }
          resolve();
        };
        img.onerror = () => {
          resolve();
        };
      });
    };

    const preloadSequence = async () => {
      // 1. Load first & last frames immediately
      await Promise.all([loadFrame(0), loadFrame(TOTAL_FRAMES - 1)]);

      // 2. Load evenly spaced keyframes so fast touch scrubbing always hits sharp frames
      const keyframeIndices: number[] = [];
      const keyframeSet = new Set<number>([0, TOTAL_FRAMES - 1]);
      for (let i = 10; i < TOTAL_FRAMES - 1; i += 10) {
        keyframeIndices.push(i);
        keyframeSet.add(i);
      }
      await Promise.all(keyframeIndices.map((idx) => loadFrame(idx)));

      // 3. Stream remaining frames in bounded parallel batches
      const remaining: number[] = [];
      for (let i = 1; i < TOTAL_FRAMES - 1; i++) {
        if (!keyframeSet.has(i)) {
          remaining.push(i);
        }
      }

      const concurrency = 6;
      let cursor = 0;

      const worker = async () => {
        while (!cancelled && cursor < remaining.length) {
          const nextIdx = remaining[cursor++];
          await loadFrame(nextIdx);
        }
      };

      await Promise.all(Array.from({length: concurrency}, () => worker()));
    };

    preloadSequence();

    return () => {
      cancelled = true;
    };
  }, [renderFrame]);

  // Unified sticky-track scroll listener for both mobile touchscreens and desktop
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncReducedMotion = () => {
      const prefersReduced = motionQuery.matches;
      setReducedMotion(prefersReduced);
      if (prefersReduced) {
        targetProgressRef.current = 1;
        smoothProgressRef.current = 1;
        applyVisualState(1);
      }
    };

    syncReducedMotion();

    const computeScrollProgress = (): number => {
      const track = trackRef.current;
      if (!track) return 0;
      const rect = track.getBoundingClientRect();
      const scrollableDistance = track.offsetHeight - window.innerHeight;
      if (scrollableDistance <= 0) return 1;
      const raw = -rect.top / scrollableDistance;
      return Math.max(0, Math.min(1, raw));
    };

    let lastRenderedProgress = -1;

    const tick = () => {
      rafLoopRef.current = null;
      if (motionQuery.matches) return;

      const target = targetProgressRef.current;
      const current = smoothProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) < 0.0015) {
        smoothProgressRef.current = target;
      } else {
        smoothProgressRef.current = current + diff * 0.28;
        rafLoopRef.current = window.requestAnimationFrame(tick);
      }

      if (Math.abs(smoothProgressRef.current - lastRenderedProgress) > 0.0005) {
        lastRenderedProgress = smoothProgressRef.current;
        applyVisualState(smoothProgressRef.current);
      }
    };

    const handleScroll = () => {
      if (motionQuery.matches) return;
      targetProgressRef.current = computeScrollProgress();
      if (rafLoopRef.current === null) {
        rafLoopRef.current = window.requestAnimationFrame(tick);
      }
    };

    const handleResize = () => {
      if (motionQuery.matches) {
        applyVisualState(1);
        return;
      }
      targetProgressRef.current = computeScrollProgress();
      smoothProgressRef.current = targetProgressRef.current;
      applyVisualState(smoothProgressRef.current);
    };

    // Initial paint
    handleResize();

    window.addEventListener('scroll', handleScroll, {passive: true});
    window.addEventListener('resize', handleResize, {passive: true});
    motionQuery.addEventListener('change', syncReducedMotion);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', syncReducedMotion);
      if (rafLoopRef.current !== null) {
        cancelAnimationFrame(rafLoopRef.current);
        rafLoopRef.current = null;
      }
    };
  }, [applyVisualState]);

  const jumpToEnd = () => {
    const track = trackRef.current;
    if (!track) return;
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const scrollableDistance = Math.max(0, track.offsetHeight - window.innerHeight);
    const scrollTarget = trackTop + scrollableDistance * 0.94;
    window.scrollTo({top: scrollTarget, behavior: 'smooth'});
  };

  return (
    <section
      aria-label="Jaydons Towing Services Cinematic Story"
      className="relative bg-[#08090C]"
    >
      {/* Outer scroll track powering native CSS sticky across mobile & desktop */}
      <div
        ref={trackRef}
        className={`relative w-full ${
          reducedMotion ? 'h-[100dvh]' : 'h-[360dvh] md:h-[420dvh]'
        }`}
      >
        {/* Sticky 100dvh Stage (works reliably on iOS Safari, Android Chrome & Desktop) */}
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#08090C]">
          {/* Subtle ambient sunset glow on portrait mobile behind framed canvas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(234,88,12,0.16),rgba(8,9,12,0.96)_70%)] md:hidden"
          />

          {/* Framed on portrait mobile for full subject visibility; edge-to-edge on desktop */}
          <div className="absolute inset-x-0 top-[10dvh] h-[68dvh] overflow-hidden md:inset-0 md:h-full">
            {/* Immediate first-frame paint underneath canvas to guarantee zero blank flash */}
            <img
              src={HERO_FRAMES[reducedMotion ? TOTAL_FRAMES - 1 : 0]}
              alt="Jaydons Towing Services Spider-Man branded heavy recovery truck on a South African highway"
              className="absolute inset-0 z-0 h-full w-full object-cover object-[72%_50%] brightness-[1.18] contrast-[1.06] saturate-[1.08] md:object-center"
            />

            {/* Scroll-scrubbed 300-frame Canvas Sequence */}
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="absolute inset-0 z-10 block h-full w-full brightness-[1.18] contrast-[1.06] saturate-[1.08]"
            />

            {/* Soft mobile top edge blend into dark sky */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-16 bg-gradient-to-b from-[#08090C] to-transparent md:hidden"
            />
            {/* Soft bottom edge blend */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-[#08090C] via-[#08090C]/35 to-transparent md:h-36 md:from-[#08090C]/80 md:via-[#08090C]/15"
            />
          </div>

          {/* Subtle outer contrast scrim — appears ONLY after scroll animation completes */}
          <div
            ref={heroScrimRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-[#08090C]/25 backdrop-blur-[2px] opacity-0"
          />

          {/* Subtle Spider-Web geometric overlay */}
          <WebGeometryOverlay className="pointer-events-none absolute inset-0 z-20 h-full w-full text-white opacity-20 md:opacity-25" />

          {/* HERO TEXT CARD OVERLAY — Appears strictly after the 300-frame scroll animation completes */}
          <div
            ref={heroTextRef}
            className="pointer-events-none absolute inset-0 z-30 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-24 opacity-0 md:justify-center md:px-6 md:pt-12 md:pb-20 lg:px-8"
          >
            <div className="max-w-2xl rounded-xl border border-white/15 bg-[#08090C]/65 p-6 shadow-2xl shadow-black/55 backdrop-blur-xl sm:p-8 lg:p-10">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest text-[#EF4444] uppercase sm:text-xs">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Ladysmith · N3 Highway · Durban · 20+ Years</span>
              </div>
              <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white uppercase leading-[0.98] sm:mt-4 sm:text-5xl lg:text-6xl">
                WHEN THE UNEXPECTED HAPPENS, WE&apos;RE THERE.
              </h1>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-gray-100 sm:mt-5 sm:text-lg lg:text-xl">
                Professional Towing &amp; Accident Recovery – Anytime, Anywhere.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#DC2626] px-5 py-3 text-xs font-bold tracking-wider text-white uppercase shadow-lg shadow-black/40 transition-colors duration-150 hover:bg-[#B91C1C] sm:px-6 sm:py-3.5 sm:text-sm whitespace-nowrap shrink-0"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="font-mono-tabular">
                    Call {COMPANY_INFO.phoneDisplay}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded border border-white/30 bg-[#0D111A]/85 px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-sm transition-colors duration-150 hover:border-white hover:bg-white/10 sm:px-6 sm:py-3.5 sm:text-sm whitespace-nowrap shrink-0"
                >
                  <span>Our Services</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Pinned Stage Progress & Controls */}
          <div className="absolute inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#08090C]/70 backdrop-blur-md">
            <div
              ref={progressBarRef}
              aria-hidden="true"
              className="h-0.5 w-full origin-left scale-x-0 bg-gradient-to-r from-[#DC2626] via-[#EF4444] to-[#2563EB]"
            />
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 py-3 pr-44 pl-4 sm:px-6 lg:px-8">
              <div className="min-w-0 text-[11px] font-semibold tracking-wider uppercase sm:text-xs">
                {!animationComplete ? (
                  <span className="inline-flex items-center gap-1.5 text-gray-200 whitespace-nowrap">
                    <ArrowDown
                      className="h-3.5 w-3.5 shrink-0 animate-bounce text-[#EF4444]"
                      aria-hidden="true"
                    />
                    <span className="sm:hidden">Scroll</span>
                    <span className="hidden sm:inline">
                      Scroll to watch recovery sequence
                    </span>
                  </span>
                ) : (
                  <span className="truncate text-white">
                    <span className="sm:hidden">Jaydons Towing</span>
                    <span className="hidden sm:inline">
                      Jaydons Towing Services · Ladysmith, N3 &amp; Durban
                    </span>
                  </span>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-3 sm:gap-5">
                {!animationComplete && !reducedMotion && (
                  <button
                    type="button"
                    onClick={jumpToEnd}
                    className="py-1 text-[11px] font-semibold tracking-wider text-gray-300 uppercase transition-colors hover:text-white sm:text-xs whitespace-nowrap shrink-0"
                  >
                    <span className="sm:hidden">Skip</span>
                    <span className="hidden sm:inline">Skip Animation</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onSkipToServices}
                  className="hidden items-center gap-1.5 py-1 text-xs font-medium text-gray-200 transition-colors hover:text-white sm:inline-flex whitespace-nowrap shrink-0"
                >
                  <span>Explore Services</span>
                  <ArrowDown className="h-3.5 w-3.5 text-[#EF4444]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
