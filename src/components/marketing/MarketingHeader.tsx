'use client'

import Image from 'next/image'
import { useEffect, useId, useState } from 'react'

import { Button } from '@/components/ui/button'
import { LOGIN_URL, NAV_ANCHORS, SIGNUP_URL } from '@/lib/site'
import { cn } from '@/lib/utils'

type Props = {
  /** `light` for ivory pages (e.g. /contact); `auto` follows hero → product scroll. */
  tone?: 'auto' | 'light'
}

export function MarketingHeader({ tone = 'auto' }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [overLight, setOverLight] = useState(tone === 'light')
  const [menuOpen, setMenuOpen] = useState(false)
  const forceLight = tone === 'light'
  const menuId = useId()

  useEffect(() => {
    const update = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      if (forceLight) {
        setOverLight(true)
        return
      }
      const product = document.getElementById('product')
      if (product) {
        setOverLight(product.getBoundingClientRect().top < 80)
      } else {
        setOverLight(y > window.innerHeight * 0.85)
      }
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [forceLight])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  useEffect(() => {
    const value = menuOpen ? 'hidden' : ''
    document.documentElement.style.overflow = value
    document.body.style.overflow = value
    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const light = !menuOpen && (forceLight || overLight)
  const solid = forceLight || scrolled || overLight

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200',
          menuOpen
            ? 'border-b border-white/10 bg-evergreen-deep'
            : solid
              ? light
                ? 'border-b border-stone/80 bg-ivory/92 backdrop-blur-md'
                : 'border-b border-white/10 bg-evergreen-deep/88 backdrop-blur-md'
              : 'border-b border-transparent bg-transparent',
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-4 px-5 sm:h-[76px] sm:px-8">
          <a
            href="/"
            aria-label="Docket Tree home"
            className="inline-flex shrink-0"
          >
            <Image
              src="/brand/logo-horizontal.png"
              alt="Docket Tree"
              width={180}
              height={53}
              className={cn(
                'h-8 w-auto sm:h-9',
                light ? '' : 'brightness-0 invert',
              )}
              priority
            />
          </a>

          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Primary"
          >
            {NAV_ANCHORS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  'text-sm font-medium tracking-wide transition-colors',
                  light
                    ? 'text-slate hover:text-evergreen'
                    : 'text-ivory/88 hover:text-ivory',
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div
            className={cn('hidden items-center gap-2', !menuOpen && 'sm:flex')}
          >
            <Button asChild variant={light ? 'ghost' : 'inverse'} size="sm">
              <a href={LOGIN_URL}>Log in</a>
            </Button>
            <Button asChild variant="accent" size="sm">
              <a href={SIGNUP_URL}>Start Free Trial</a>
            </Button>
          </div>

          <button
            type="button"
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center rounded-lg lg:hidden',
              menuOpen
                ? 'text-ivory outline-ivory transition-colors hover:bg-ivory/15 active:bg-ivory/25'
                : light
                  ? 'text-charcoal'
                  : 'text-ivory',
            )}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="sr-only">{menuOpen ? 'Close' : 'Menu'}</span>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden
            >
              {menuOpen ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id={menuId}
          className="fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-evergreen-deep pt-[72px] sm:pt-[76px] lg:hidden"
        >
          <nav
            className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-8"
            aria-label="Mobile"
          >
            <ul className="pt-2">
              {NAV_ANCHORS.map((item) => (
                <li key={item.href} className="border-b border-ivory/10">
                  <a
                    href={item.href}
                    className="flex items-center py-[18px] text-xl font-medium tracking-tight text-ivory transition-colors hover:text-amber-gold focus-visible:text-amber-gold"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-3 pt-8">
              <Button
                asChild
                variant="inverse"
                size="lg"
                className="border-ivory/70 bg-ivory/12 text-ivory hover:border-ivory hover:bg-ivory/22 active:bg-ivory/30 aria-disabled:pointer-events-none aria-disabled:opacity-50 focus-visible:ring-ivory focus-visible:ring-offset-evergreen-deep"
              >
                <a href={LOGIN_URL} onClick={() => setMenuOpen(false)}>
                  Log in
                </a>
              </Button>
              <Button
                asChild
                variant="accent"
                size="lg"
                className="active:bg-[#b68629] aria-disabled:pointer-events-none aria-disabled:opacity-50 focus-visible:ring-offset-evergreen-deep"
              >
                <a href={SIGNUP_URL} onClick={() => setMenuOpen(false)}>
                  Start Free Trial
                </a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
