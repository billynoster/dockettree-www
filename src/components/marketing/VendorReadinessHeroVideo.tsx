'use client'

import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'

import { cn } from '@/lib/utils'

const VIDEO_SRC = '/marketing/vendor-readiness/hero-loop.mp4'
const POSTER_SRC = '/marketing/vendor-readiness/hero-poster.jpg'

type VendorReadinessHeroVideoProps = {
  className?: string
}

/**
 * Muted looping hero motion for /vendor-readiness.
 * Reduced-motion: static poster only (no autoplay).
 */
export function VendorReadinessHeroVideo({
  className,
}: VendorReadinessHeroVideoProps) {
  const reduce = useReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)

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

  // Subtle opacity ease across the hard loop cut (no MP4 re-edit).
  useEffect(() => {
    if (reduce) return
    const video = videoRef.current
    if (!video) return

    const FADE = 0.28
    const onTimeUpdate = () => {
      const { currentTime, duration } = video
      if (!Number.isFinite(duration) || duration <= 0) return
      const remaining = duration - currentTime
      if (remaining < FADE) {
        video.style.opacity = String(Math.max(0.45, remaining / FADE))
      } else if (currentTime < FADE) {
        video.style.opacity = String(Math.min(1, 0.45 + (currentTime / FADE) * 0.55))
      } else {
        video.style.opacity = '1'
      }
    }

    video.addEventListener('timeupdate', onTimeUpdate)
    return () => video.removeEventListener('timeupdate', onTimeUpdate)
  }, [reduce])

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
          <video
            ref={videoRef}
            className="h-full w-full object-cover object-[78%_48%] transition-opacity duration-150 ease-out lg:object-contain lg:object-center"
            poster={POSTER_SRC}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            aria-label="Docket Tree connects scattered vendor sources into one readiness workspace"
          >
            <source src={VIDEO_SRC} type="video/mp4" />
          </video>
        )}
      </div>
    </div>
  )
}
