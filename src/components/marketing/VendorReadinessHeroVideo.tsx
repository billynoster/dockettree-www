'use client'

import { useReducedMotion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

const VIDEO_SRC = '/marketing/vendor-readiness/hero-loop.mp4'
const POSTER_SRC = '/marketing/vendor-readiness/hero-poster.jpg'

type VendorReadinessHeroVideoProps = {
  className?: string
}

/**
 * Looping hero motion for /vendor-readiness.
 * Starts muted for autoplay; mute/unmute is user-initiated.
 * Reduced-motion: static poster only (no autoplay).
 */
export function VendorReadinessHeroVideo({
  className,
}: VendorReadinessHeroVideoProps) {
  const reduce = useReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    if (reduce) return
    const video = videoRef.current
    if (!video) return

    const syncPlayback = (visible: boolean) => {
      if (visible) {
        void video.play().catch(() => {
          /* Autoplay can still be blocked; poster remains. */
        })
      } else {
        video.pause()
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        syncPlayback(Boolean(entry?.isIntersecting))
      },
      { threshold: 0.2 },
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [reduce])

  const toggleMute = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    const nextMuted = !video.muted
    video.muted = nextMuted
    setMuted(nextMuted)
  }, [])

  return (
    <div
      className={cn(
        'overflow-hidden rounded-[18px] border border-stone bg-ivory shadow-[0_20px_50px_rgba(32,38,35,0.09)]',
        className,
      )}
    >
      {/*
        Mobile uses a taller frame + right-biased cover so the workspace/UI
        stays readable; dense left-side type in the MP4 is not the focus.
        Large layouts show the full 16:9 story with object-contain.
      */}
      <div className="relative aspect-[5/4] w-full overflow-hidden bg-evergreen-deep/90 sm:aspect-[16/10] lg:aspect-video">
        {reduce ? (
          // eslint-disable-next-line @next/next/no-img-element -- static export poster; keep plain img for reduced-motion
          <img
            src={POSTER_SRC}
            alt="Docket Tree connects scattered vendor sources into one readiness workspace"
            width={1280}
            height={720}
            className="h-full w-full object-cover object-[78%_48%] lg:object-contain lg:object-center"
            decoding="async"
          />
        ) : (
          <>
            {/*
              Stable underlay for any brief decode gap at native loop restart.
              Do not opacity-fade the <video> on timeupdate — that caused the
              visible flash. Avoid a video poster= attribute once playing;
              some engines re-show it on loop seek.
            */}
            {/* eslint-disable-next-line @next/next/no-img-element -- poster underlay for loop stability */}
            <img
              src={POSTER_SRC}
              alt=""
              width={1280}
              height={720}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[78%_48%] lg:object-contain lg:object-center"
              decoding="async"
            />
            <video
              ref={videoRef}
              className="relative z-[1] h-full w-full bg-transparent object-cover object-[78%_48%] lg:object-contain lg:object-center"
              muted={muted}
              loop
              playsInline
              autoPlay
              preload="auto"
              aria-label="Docket Tree connects scattered vendor sources into one readiness workspace"
            >
              <source src={VIDEO_SRC} type="video/mp4" />
            </video>
            <button
              type="button"
              onClick={toggleMute}
              aria-pressed={!muted}
              aria-label={muted ? 'Unmute video' : 'Mute video'}
              className="absolute right-3 bottom-3 z-[2] inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-charcoal/70 text-ivory shadow-sm backdrop-blur-sm transition-colors hover:bg-charcoal/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-evergreen focus-visible:ring-offset-2 focus-visible:ring-offset-ivory sm:right-4 sm:bottom-4"
            >
              {muted ? (
                <VolumeX className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Volume2 className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </>
        )}
      </div>
    </div>
  )
}
