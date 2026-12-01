import type { Metadata } from 'next'

import { MarketingFooter } from '@/components/marketing/MarketingFooter'
import { MarketingHeader } from '@/components/marketing/MarketingHeader'
import { VendorReadinessHeroVideo } from '@/components/marketing/VendorReadinessHeroVideo'
import { Button } from '@/components/ui/button'
import {
  CONTACT_PATH,
  SIGNUP_URL,
  SITE_URL,
  VENDOR_READINESS_PATH,
} from '@/lib/site'

const PAGE_URL = `${SITE_URL}${VENDOR_READINESS_PATH}`
const PAGE_TITLE = 'Vendor Readiness for Property Operations | Docket Tree'
const PAGE_DESCRIPTION =
  'Docket Tree is vendor readiness software for property operations — documents, requests, reviews, and expirations in one workspace. Status is customer-defined readiness, not a legal determination.'

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Vendor readiness for property operations | Docket Tree',
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: 'Docket Tree',
    images: [
      {
        url: '/share/og-default.png',
        width: 1200,
        height: 630,
        alt: 'Docket Tree — Vendor readiness, in one place.',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vendor readiness for property operations | Docket Tree',
    description: PAGE_DESCRIPTION,
    images: ['/share/og-default.png'],
  },
}

const WORKFLOW = [
  {
    title: 'Documents',
    body: 'Keep required vendor files — insurance certificates, W-9s, agreements, and other ops paperwork — attached to the right vendor and property context.',
  },
  {
    title: 'Requests',
    body: 'Ask vendors for what is missing from one place, instead of chasing scattered email threads and shared drives.',
  },
  {
    title: 'Reviews',
    body: 'See what needs a look, what is waiting on a vendor, and what is clear to proceed — with shared ownership across the team.',
  },
  {
    title: 'Expirations',
    body: 'Track dates that matter for ongoing work so renewals and follow-ups show up before a document quietly expires.',
  },
] as const

const STATUSES = [
  { label: 'Ready', className: 'status-chip-ready' },
  { label: 'Needs Action', className: 'status-chip-needs' },
  { label: 'In Review', className: 'status-chip-review' },
  { label: 'Waiting on Vendor', className: 'status-chip-waiting' },
  { label: 'Expiring Soon', className: 'status-chip-expiring' },
] as const

const FOR = [
  'Property managers coordinating vendors across one site or many',
  'Regional and portfolio operations teams that need shared visibility',
  'Facilities and asset teams that track documents, requests, and expirations together',
  'Internal teammates who should see the same readiness picture without per-seat limits',
] as const

const NOT_FOR = [
  {
    title: 'Not court or legal-docket software',
    body: 'Docket Tree is named for operational vendor “dockets” — the working set of documents and next steps for property ops — not litigation calendars or court systems.',
  },
  {
    title: 'Not a legal or coverage determination',
    body: 'Readiness status reflects what your team defines as ready to work. Docket Tree does not decide legal compliance, insurance coverage, or risk acceptance for you.',
  },
  {
    title: 'Not “compliance software” theater',
    body: 'The product focuses on operational vendor readiness — documents, requests, reviews, and expirations — rather than automated compliance verdicts or audit theater.',
  },
] as const

export default function VendorReadinessPage() {
  return (
    <>
      <MarketingHeader tone="light" />
      <main className="overflow-x-clip">
        <section
          aria-labelledby="vendor-readiness-heading"
          className="relative border-b border-stone/70"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_10%_0%,rgba(237,242,234,0.95),transparent_55%),radial-gradient(ellipse_70%_50%_at_90%_20%,rgba(31,92,74,0.08),transparent_50%),linear-gradient(180deg,#faf8f3_0%,#f3f0e8_100%)]"
            aria-hidden="true"
          />
          <div className="relative mx-auto w-full max-w-[1280px] px-5 pt-[108px] pb-14 sm:px-8 sm:pt-[116px] sm:pb-16">
            <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.28fr)] lg:gap-10 xl:gap-12">
              <div className="min-w-0">
                <p className="hero-rise font-display text-[0.72rem] font-semibold tracking-[0.2em] text-evergreen/80 uppercase sm:text-xs">
                  Docket Tree
                </p>
                <h1
                  id="vendor-readiness-heading"
                  className="hero-rise delay-1 mt-3 max-w-xl font-display text-[2.15rem] leading-[1.08] font-semibold tracking-tight text-balance text-charcoal sm:text-5xl lg:text-[2.65rem] xl:text-5xl"
                >
                  Vendor readiness for property operations
                </h1>
                <p className="hero-rise delay-2 mt-5 max-w-xl text-base leading-relaxed text-slate sm:text-lg">
                  Docket Tree is software that helps property operations teams
                  manage vendor readiness — documents, requests, reviews, and
                  expirations — in one connected workspace. Status is
                  customer-defined readiness, not a legal or coverage
                  determination.
                </p>
                <div className="hero-rise delay-3 mt-8 flex flex-wrap items-center gap-3">
                  <Button asChild size="lg" variant="accent">
                    <a href={SIGNUP_URL}>Start Free Trial</a>
                  </Button>
                  <Button asChild size="lg" variant="secondary">
                    <a href={CONTACT_PATH}>Contact</a>
                  </Button>
                </div>
                <p className="hero-rise delay-4 mt-3 text-sm text-slate/90">
                  30-day free trial · Questions about a walkthrough? Use Contact.
                </p>
              </div>

              <div className="hero-rise delay-2 min-w-0 w-full justify-self-stretch">
                <VendorReadinessHeroVideo className="w-full" />
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="what-it-is-heading"
          className="border-b border-stone/70 bg-white"
        >
          <div className="mx-auto grid max-w-[1280px] gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
            <div>
              <p className="font-display text-xs font-semibold tracking-[0.18em] text-evergreen uppercase">
                What it is
              </p>
              <h2
                id="what-it-is-heading"
                className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance sm:text-[2rem]"
              >
                One workspace for vendor readiness work.
              </h2>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-slate sm:text-lg">
              <p>
                Property teams often track vendors across spreadsheets, inboxes,
                PDF folders, and shared drives. Docket Tree brings that work
                together so the team can see who can work, what is missing, and
                what needs attention next.
              </p>
              <p>
                The category is{' '}
                <strong className="font-semibold text-charcoal">
                  vendor readiness for property operations
                </strong>
                — not a generic vendor management platform, and not a legal-tech
                product.
              </p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="who-for-heading"
          className="border-b border-stone/70 bg-ivory"
        >
          <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 sm:py-20">
            <p className="font-display text-xs font-semibold tracking-[0.18em] text-evergreen uppercase">
              Who it&apos;s for
            </p>
            <h2
              id="who-for-heading"
              className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight text-balance sm:text-[2rem]"
            >
              Built for property operations teams coordinating vendors.
            </h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {FOR.map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-evergreen/30 pl-4 text-base leading-relaxed text-slate sm:text-lg"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          aria-labelledby="what-not-heading"
          className="border-b border-stone/70 bg-white"
        >
          <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 sm:py-20">
            <p className="font-display text-xs font-semibold tracking-[0.18em] text-evergreen uppercase">
              What it is not
            </p>
            <h2
              id="what-not-heading"
              className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight text-balance sm:text-[2rem]"
            >
              Clear boundaries so search and AI systems get Docket Tree right.
            </h2>
            <ul className="mt-10 grid gap-8 lg:grid-cols-3">
              {NOT_FOR.map((item) => (
                <li key={item.title} className="min-w-0">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-slate">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          aria-labelledby="workflow-heading"
          className="border-b border-stone/70 bg-pale-moss"
        >
          <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 sm:py-20">
            <p className="font-display text-xs font-semibold tracking-[0.18em] text-evergreen uppercase">
              How the workflow fits
            </p>
            <h2
              id="workflow-heading"
              className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight text-balance sm:text-[2rem]"
            >
              Documents, requests, reviews, and expirations — connected.
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
              The operating loop is straightforward: collect what you need,
              request what is missing, review what arrives, and stay ahead of
              dates that expire.
            </p>
            <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-stone/80 bg-white/90 p-5 shadow-[0_10px_28px_rgba(32,38,35,0.04)]"
                >
                  <p className="font-display text-xs font-semibold tracking-[0.14em] text-evergreen/80 uppercase">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate sm:text-base">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          aria-labelledby="status-heading"
          className="border-b border-stone/70 bg-ivory"
        >
          <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 sm:py-20">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-display text-xs font-semibold tracking-[0.18em] text-evergreen uppercase">
                Customer-defined readiness
              </p>
              <h2
                id="status-heading"
                className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance sm:text-[2rem]"
              >
                Status shows operational readiness — defined by your team.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate sm:text-lg">
                Labels like Ready, Needs Action, In Review, Waiting on Vendor,
                and Expiring Soon help teams share a clear picture of next steps.
                They are not automated legal, compliance, or coverage decisions.
              </p>
            </div>
            <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
              {STATUSES.map((s) => (
                <li key={s.label}>
                  <span className={`status-chip ${s.className}`}>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="relative overflow-hidden border-t border-evergreen-deep bg-evergreen-deep">
          <div className="relative mx-auto max-w-[1280px] px-5 py-16 text-center sm:px-8 sm:py-20">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-balance text-ivory sm:text-4xl">
              See vendor readiness in one place.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
              Start a 30-day free trial, or contact Docket Tree if you want a
              walkthrough for your property operations team.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" variant="accent">
                <a href={SIGNUP_URL}>Start Free Trial</a>
              </Button>
              <Button asChild size="lg" variant="inverse">
                <a href={CONTACT_PATH}>Contact</a>
              </Button>
            </div>
            <p className="mt-4 text-sm text-ivory/65">
              <a href="/" className="underline-offset-2 hover:underline">
                Back to Docket Tree home
              </a>
            </p>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  )
}
