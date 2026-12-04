/* eslint-disable @next/next/no-img-element */

import type { Metadata } from 'next'
import Image from 'next/image'
import StatNumber from '@/components/site/StatNumber'
import { SoundProvider, SoundVideoCard } from '@/components/site/SoundVideo'
import WorkGrid from '../workwithus/WorkGrid'
import FormatGrid from '../workwithus/FormatGrid'
import BookCall from '../workwithus/BookCall'
import StickyCta from '../workwithus/StickyCta'
import { freeSlots } from '@/lib/cal-api'

/*
  Landing page for coaches and consultants. Same shape as /workwithus:
  self-contained (no nav, no links out). Proof first (AdClients background,
  client screenshots, the creative), booking further down at #book.
  Built on Archie's years in the coaching space at AdClients, so the copy
  leads with that and keeps ecom in the background. No prices on the page.
*/

export const metadata: Metadata = {
  title: 'Ads for Coaches and Consultants',
  description:
    'Meta ads, creative, scripts and funnels for coaches and consultants with a proven high-ticket offer. From the former head of setting at AdClients, where clients generated over $150 million. Book a free funnel and ads review.',
  alternates: { canonical: '/coaches' },
  robots: { index: false, follow: true },
  openGraph: {
    title: 'Upper Floor for Coaches',
    description:
      'Ads, creative and funnels for coaches with a proven offer, from someone who has sat on your side of the sales call.',
    type: 'website',
    url: 'https://upperfloor.co/coaches',
    siteName: 'Upper Floor',
    images: [{ url: '/media/hero-poster.jpg', width: 1280, height: 720, alt: 'Upper Floor' }],
  },
}

const CTA_LABEL = 'Book a call'

const ctaClass =
  'inline-flex items-center justify-center rounded-full bg-brand-green px-8 py-4 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-green-dark hover:shadow-xl'

const STATS = [
  { value: 1, prefix: '$', suffix: 'M+', label: 'earned through AdClients training and coaching', source: '7 Figure Award' },
  { value: 5, suffix: '+ yrs', label: 'running setting and sales for coaches', source: 'Head of setting' },
]

const CREDENTIALS = [
  { value: '$150M+', label: 'client revenue I had a hand in at AdClients' },
  { value: '3,556', label: 'sales in 14 days for one client' },
  { value: '£1.5M+', label: 'Meta spend run for one client in a year' },
]

const TICKER_LOGOS = [
  { src: '/media/portfolio/logo-songarchitect.png', alt: 'Song Architect', height: 38 },
  { src: '/media/portfolio/logo-aurora.png', alt: 'Aurora', height: 16 },
  { src: '/media/portfolio/logo-toastybody.png', alt: 'Toastybody', height: 22 },
  { src: '/media/portfolio/logo-dissertationcollective.png', alt: 'Dissertation Collective', height: 20 },
  { src: '/media/portfolio/logo-somerwell-v2.svg', alt: 'Somerwell', height: 18 },
  { src: '/media/portfolio/logo-fastframe.svg', alt: 'Fastframe', height: 17 },
  { src: '/media/portfolio/logo-ion8.png', alt: 'ION8', height: 22 },
  { src: '/media/portfolio/logo-kelv.png', alt: 'KELV', height: 16 },
  { src: '/media/portfolio/logo-nootropict.png', alt: 'Nootropict', height: 17 },
]

type Receipt = {
  src: string
  alt: string
  w: number
  h: number
  headline: string
  sub: string
  tag: string
  sizes: string
  className?: string
  imgWrap?: string
  imgClass?: string
}

const RECEIPTS: Receipt[] = [
  {
    src: '/media/coaches/aurora-12-months.jpg',
    alt: 'Aurora dashboard, last 12 months: £1,529,321 ad spend, 31,158 purchases, up 228% on the year before',
    w: 1600,
    h: 460,
    headline: '£1.53M spend, 31,158 sales',
    sub: 'Aurora, last 12 months. Spend up 228% on the year before.',
    tag: 'Meta · 12 months',
    sizes: '(min-width: 1024px) 760px, 100vw',
    className: 'lg:col-span-2',
  },
  {
    src: '/media/nootropic-roas.png',
    alt: 'Meta Ads Manager: campaigns returning 17.54, 30.86 and 8.24 purchase ROAS',
    w: 934,
    h: 1685,
    headline: '30.86x ROAS',
    sub: 'Nootropict, best campaign in Ads Manager.',
    tag: 'Meta',
    sizes: '(min-width: 1024px) 370px, 100vw',
    className: 'lg:row-span-2',
    imgWrap: 'max-h-[520px] overflow-hidden lg:max-h-none lg:min-h-[420px]',
    imgClass: 'lg:absolute lg:inset-0 lg:h-full lg:object-cover lg:object-top',
  },
  {
    src: '/media/coaches/somerwell-14-days.jpg',
    alt: 'Somerwell dashboard, 14 days: $131,005 ad spend, 3,556 purchases',
    w: 1600,
    h: 428,
    headline: '3,556 sales in 14 days',
    sub: 'Somerwell, $131k spend in a fortnight.',
    tag: 'Meta · 14 days',
    sizes: '(min-width: 1024px) 760px, 100vw',
    className: 'lg:col-span-2',
  },
  {
    src: '/media/coaches/toasty-month.jpg',
    alt: 'ToastyBody dashboard: £88,688 ad spend, 1,443 purchases, 2.16 ROAS in a month',
    w: 1600,
    h: 250,
    headline: '£88k spend, 2.16 ROAS',
    sub: 'ToastyBody, one month in the US. Best campaign at 3.88.',
    tag: 'Meta · 30 days',
    sizes: '(min-width: 1024px) 760px, 100vw',
    className: 'lg:col-span-2',
  },
  {
    src: '/media/coaches/song-architect-views.jpg',
    alt: 'Instagram insights: 2,476,086 views in 90 days, 93.9% from non-followers',
    w: 1000,
    h: 762,
    headline: '2.47M views',
    sub: 'Song Architect organic, 90 days. 94% from non-followers.',
    tag: 'Instagram',
    sizes: '(min-width: 1024px) 370px, 100vw',
  },
]

const FIT = [
  'You have a high-ticket offer that already sells, ideally £5k and up.',
  'You sell on calls, whether you take them yourself or have a sales team.',
  'You are ready to put real budget behind paid ads and scale.',
  'You want a partner in the numbers, not just someone to press buttons.',
]


const FUNNELS = [
  { name: 'VSL funnels', body: 'One strong video does the selling before the call, so prospects turn up warm.' },
  { name: 'Webinars', body: 'Teach first, then pitch. Great for bigger tickets and longer decisions.' },
  { name: 'Quiz funnels', body: 'Segment people as they come in and send each one the right next step.' },
  { name: 'Lead magnets', body: 'Build the list cheaply, then turn it into booked calls with follow-up.' },
  { name: 'Application funnels', body: 'Straight to a booked call, with questions that filter out the time-wasters.' },
]

const SERVICES = [
  {
    num: '01',
    title: 'Meta ads, managed',
    body: 'Campaign structure, budgets, testing and scaling. Judged on cost per qualified call that actually shows up, not cheap leads.',
  },
  {
    num: '02',
    title: 'Creative that sounds like you',
    body: 'Talking-head edits, AI ads, statics and fresh variations every week, so winners never go stale.',
  },
  {
    num: '03',
    title: 'Scripts and funnels',
    body: 'Ad scripts, VSL and webinar scripts, landing pages and the funnel around them. We test until we find what works for your offer.',
  },
  {
    num: '04',
    title: 'Back-end feedback',
    body: 'Show rates, setting and close rates. I ran a setting team, so we look at the whole journey and fix the leak, wherever it is.',
  },
]

const PARTNERSHIP = [
  {
    title: 'We look past the ad account',
    body: 'Cheap leads mean nothing if they never show or never buy. We track the whole journey through to cash collected.',
  },
  {
    title: 'You talk to the people doing the work',
    body: 'No account managers passing notes along. Regular calls with the team building your ads and funnels.',
  },
  {
    title: 'We only win when you do',
    body: 'We keep the client list small and only take on offers we believe in. Your growth is our case study.',
  },
]

const CALL_STEPS = [
  {
    num: '1',
    title: 'Book a slot',
    body: '30 minutes on Google Meet. Bring your offer, your funnel and your rough numbers.',
  },
  {
    num: '2',
    title: 'We review your funnel and ads',
    body: 'Offer, funnel, ads and show and close rates: what is working, what is not and where people drop off.',
  },
  {
    num: '3',
    title: 'You leave with a plan',
    body: 'Clear next steps you can act on straight away, whether we end up working together or not.',
  },
]

const FAQ = [
  {
    q: 'Do I need to be running ads already?',
    a: 'No, but you do need an offer that already sells. If it converts from referrals or organic, ads are how you scale it. If you are already running ads, we will dig into the account on the call.',
  },
  {
    q: 'Which funnel will you use?',
    a: 'Whichever suits your offer and audience. VSL, webinar, quiz, lead magnet or straight to an application. We often test more than one before we double down.',
  },
  {
    q: 'Do you write the scripts?',
    a: 'Yes. Ad scripts, VSL scripts and webinar scripts. If you are recording yourself, we write it, you film it, we edit it.',
  },
  {
    q: 'Can you help with my sales calls?',
    a: 'We do not take your calls, but we look at your show rates, setting and close rates alongside the ads. I spent years running a setting team, so if the leak is after the booking, we will tell you.',
  },
  {
    q: 'What does it cost?',
    a: 'The call is free. If we go on to work together, we quote based on your ad spend and what you actually need.',
  },
]

function ReceiptCard({ r, delay }: { r: Receipt; delay: number }) {
  return (
    <figure
      className={`reveal-on-scroll reveal-delay-${delay} flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_-25px_rgba(0,0,0,0.25)] ring-1 ring-black/5 ${r.className ?? ''}`}
    >
      <figcaption className="flex items-baseline justify-between gap-4 px-6 pb-4 pt-6">
        <div>
          <p className="font-serif text-3xl leading-none md:text-4xl">{r.headline}</p>
          <p className="mt-2 text-sm text-brand-ink/65">{r.sub}</p>
        </div>
        <p className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.15em] text-brand-green">{r.tag}</p>
      </figcaption>
      <div className={`relative flex flex-1 items-center border-t border-black/5 bg-[#faf9f7] ${r.imgWrap ?? ''}`}>
        <Image src={r.src} alt={r.alt} width={r.w} height={r.h} sizes={r.sizes} className={`w-full ${r.imgClass ?? ''}`} />
      </div>
    </figure>
  )
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-green">{children}</p>
  )
}

// The free call times are baked into the HTML (see BookCall), so re-render at most
// once a minute to keep them current.
export const revalidate = 60

export default async function CoachesPage() {
  const slots = await freeSlots().catch(() => [] as string[])

  return (
    <SoundProvider>
      <main className="min-h-screen bg-brand-ink text-white">
        {/* ── Header ── */}
        <header className="fixed inset-x-0 top-0 z-50 bg-brand-ink/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-8 md:py-4">
            <img src="/media/logo-white.png" alt="Upper Floor" className="h-10 w-auto md:h-12" />
            <a
              href="#book"
              className="rounded-full bg-brand-green px-5 py-2 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-green-dark hover:shadow-lg"
            >
              Book a call
            </a>
          </div>
        </header>

        {/* ── Hero: who we are and the proof, booking lives further down ── */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(27,138,63,0.28),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_70%,rgba(27,138,63,0.14),transparent_50%)]" />

          <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-28 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-10 md:px-8 md:pb-24 md:pt-36">
            <div>
              <p className="hero-load hero-load-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60">
                For coaches and consultants with a proven offer
              </p>
              <h1 className="hero-load hero-load-2 mt-4 text-balance font-serif text-[2.4rem] leading-[1.05] tracking-headline md:text-6xl">
                Scale your offer with people who&rsquo;ve sat on your side of the call.
              </h1>
              <p className="hero-load hero-load-3 mt-5 max-w-lg text-base leading-relaxed text-white/75 md:text-lg">
                I spent years as head of setting at AdClients, running the team that turned ad leads
                into booked and closed calls. Now Upper Floor builds the ads, creative, scripts and
                funnels that fill your calendar.
              </p>
              <div className="hero-load hero-load-4 mt-8 flex flex-wrap items-center gap-3">
                <a href="#results" className={ctaClass}>
                  See the results
                </a>
                <a
                  href="#book"
                  className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-4 text-base font-semibold text-white transition-colors duration-300 hover:border-white/60"
                >
                  Book a call
                </a>
              </div>
              <dl className="hero-load hero-load-4 mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6">
                {CREDENTIALS.map((c) => (
                  <div key={c.label}>
                    <dt className="sr-only">{c.label}</dt>
                    <dd className="font-serif text-2xl leading-none text-white md:text-3xl">{c.value}</dd>
                    <dd className="mt-2 text-[11px] leading-snug text-white/55 md:text-xs">{c.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Collage: the award, a real ad, a real client message, a real number */}
            <div className="hero-load hero-load-3 relative mx-auto h-[440px] w-full max-w-[420px] md:h-[540px] md:max-w-none">
              <div className="absolute left-0 top-4 w-[56%] -rotate-[5deg] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10">
                <Image
                  src="/media/adclients-7-figure-award.jpg"
                  alt="AdClients 7 Figure Club award presented to Archie Norris"
                  width={900}
                  height={1200}
                  priority
                  sizes="(min-width: 768px) 280px, 230px"
                  className="aspect-[4/5] w-full object-cover object-[50%_45%]"
                />
              </div>
              <div className="absolute right-0 top-0 w-[44%] rotate-[4deg] shadow-2xl">
                <SoundVideoCard id="dc-1" eager label="Our ad" />
              </div>
              <div className="absolute bottom-28 left-[4%] w-[78%] -rotate-[1.5deg] overflow-hidden rounded-xl bg-white p-1 shadow-2xl md:bottom-24">
                <Image
                  src="/media/coaches/toasty-slack-1.jpg"
                  alt="Client message in Slack: Meta absolutely ripped yesterday guys, awesome to see"
                  width={1140}
                  height={180}
                  sizes="(min-width: 768px) 360px, 300px"
                  className="w-full"
                />
              </div>
              <div className="absolute bottom-2 right-[2%] max-w-[85%] rotate-[2deg] rounded-2xl bg-brand-green px-5 py-4 shadow-2xl">
                <p className="font-serif text-3xl leading-none">£1.53M</p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
                  ad spend managed · one client · 12 months
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Client logo ticker ── */}
        <div className="overflow-hidden border-y border-white/10 py-5">
          <div className="ticker-track items-center">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
                {TICKER_LOGOS.map((logo) => (
                  <div key={`${copy}-${logo.alt}`} className="mx-8 flex items-center md:mx-12">
                    <img
                      src={logo.src}
                      alt={copy === 0 ? logo.alt : ''}
                      style={{ height: logo.height, width: 'auto', maxWidth: 'none' }}
                      className="opacity-60"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ── The background ── */}
        <section className="px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-16">
            <div className="reveal-on-scroll order-2 md:order-1">
              <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-6 md:grid-cols-1 md:gap-y-12">
                {STATS.map((s, i) => (
                  <div key={s.label} className={`reveal-on-scroll reveal-delay-${i + 1} border-l-2 border-brand-green pl-6`}>
                    <p className="font-serif text-5xl leading-none text-white md:text-6xl">
                      <StatNumber value={s.value} prefix={s.prefix} suffix={s.suffix} />
                    </p>
                    <p className="mt-3 max-w-[16rem] text-sm text-white/70">{s.label}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.15em] text-white/40">{s.source}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal-on-scroll order-1 md:order-2">
              <Eyebrow>Where this comes from</Eyebrow>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
                Years inside one of the biggest coaching businesses going.
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-white/75">
                <p>
                  I&rsquo;m Archie. I was head of setting at AdClients, running the sales and setting
                  team, and had a hand in helping clients generate over $150 million.
                </p>
                <p>
                  I&rsquo;ve seen every kind of funnel from the inside: VSLs, webinars, quiz funnels,
                  lead magnets. I&rsquo;ve seen what makes people book, what makes them show up and
                  what makes them buy.
                </p>
                <p>
                  Upper Floor brings that together with a creative team that makes ads people
                  actually want to watch. You get the strategy and the execution in one place.
                </p>
              </div>
              <p className="mt-6 text-sm text-white/50">Archie Norris, co-founder</p>
            </div>
          </div>
        </section>

        {/* ── Receipts: real screenshots from client accounts ── */}
        <section id="results" className="scroll-mt-20 bg-[#f3f1ec] px-5 py-20 text-brand-ink md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="reveal-on-scroll mx-auto max-w-2xl text-center">
              <Eyebrow>Receipts</Eyebrow>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-6xl">Screenshots, not promises.</h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-brand-ink/70 md:text-lg">
                Straight from the dashboards and Slack channels of brands we run ads and creative for.
                Different products, same job: get the right people to act, then make it profitable at
                scale.
              </p>
            </div>

            <div className="mt-14 grid gap-5 lg:grid-cols-3 lg:gap-6">
              {RECEIPTS.slice(0, 4).map((r, i) => (
                <ReceiptCard key={r.src} r={r} delay={(i % 3) + 1} />
              ))}

              <div className="reveal-on-scroll flex flex-col justify-between gap-6 rounded-3xl bg-brand-ink p-7 text-white lg:col-span-1">
                <div className="space-y-3">
                  <div className="overflow-hidden rounded-xl bg-white p-1">
                    <Image
                      src="/media/coaches/toasty-slack-1.jpg"
                      alt="Client message: Meta absolutely ripped yesterday guys, awesome to see"
                      width={1140}
                      height={180}
                      sizes="(min-width: 1024px) 340px, 90vw"
                      className="w-full"
                    />
                  </div>
                  <div className="w-4/5 overflow-hidden rounded-xl bg-white p-1">
                    <Image
                      src="/media/coaches/toasty-slack-2.jpg"
                      alt="Client message: Beautiful day so far"
                      width={560}
                      height={102}
                      sizes="(min-width: 1024px) 270px, 70vw"
                      className="w-full"
                    />
                  </div>
                </div>
                <p className="font-serif text-2xl leading-snug">
                  The messages we like getting. Clients in our Slack, on a normal week.
                </p>
              </div>

              <ReceiptCard r={RECEIPTS[4]} delay={1} />

              <div className="reveal-on-scroll reveal-delay-2 flex flex-col justify-between gap-8 rounded-3xl bg-brand-green p-8 text-white md:p-10 lg:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">Same playbook, your offer</p>
                <p className="max-w-xl font-serif text-3xl leading-tight md:text-4xl">
                  The hooks, the testing and the scaling are the same. Point them at booked calls and
                  pair them with a back end I&rsquo;ve run myself.
                </p>
                <div>
                  <a
                    href="#book"
                    className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-ink transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    Book a free review
                  </a>
                </div>
              </div>
            </div>

            <p className="reveal-on-scroll mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-brand-ink/55">
              Screenshots shared with permission and cropped to hide account details. Results depend on
              your offer, budget and back end, which is exactly what we dig into on the call.
            </p>
          </div>
        </section>

        {/* ── Work ── */}
        <section className="py-20 md:py-28">
          <div className="reveal-on-scroll mx-auto mb-8 max-w-6xl px-5 text-center md:mb-12 md:px-8">
            <Eyebrow>Our creative</Eyebrow>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-6xl">
              Ads that don&rsquo;t feel like ads.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/70 md:text-lg">
              A sample of what our team makes every week. The same eye for a hook, applied to your
              face, your story and your offer.
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.15em] text-white/40">Tap a clip for sound</p>
          </div>
          <WorkGrid />
        </section>

        {/* ── What we do ── */}
        <section className="bg-brand-green px-5 py-20 text-white md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="reveal-on-scroll mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">What we do</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-6xl">
                Everything between the scroll and the sales call.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-white/90 md:text-lg">
                Most agencies stop at the ad account. We look at the whole journey, because that&rsquo;s
                where the money is won or lost.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 md:gap-8">
              {SERVICES.map((p, i) => (
                <div key={p.num} className={`reveal-on-scroll reveal-delay-${(i % 2) + 1} rounded-3xl bg-brand-ink p-7 md:p-8`}>
                  <p className="font-serif text-4xl text-brand-green">{p.num}</p>
                  <h3 className="mt-4 text-xl font-semibold">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Funnels ── */}
        <section className="px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="reveal-on-scroll mx-auto max-w-2xl text-center">
              <Eyebrow>Funnels</Eyebrow>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-6xl">
                No one-size funnel. We find yours.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-white/70 md:text-lg">
                What works for a £3k group programme won&rsquo;t work for a £25k consultancy. We build,
                script and test until we find what converts for your offer.
              </p>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {FUNNELS.map((f, i) => (
                <div
                  key={f.name}
                  className={`reveal-on-scroll reveal-delay-${(i % 4) + 1} rounded-2xl border border-white/10 bg-white/[0.03] p-6`}
                >
                  <p className="text-lg font-semibold">{f.name}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="reveal-on-scroll mx-auto mb-8 max-w-6xl px-5 text-center md:mb-12 md:px-8">
            <Eyebrow>Range</Eyebrow>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-6xl">Every format your funnel needs</h2>
            <p className="mx-auto mt-4 max-w-lg text-base text-white/70 md:text-lg">
              Talking heads, statics, motion, AI and the odd thing that doesn&rsquo;t quite fit a
              category. If it gets the right people booking, we make it.
            </p>
          </div>
          <FormatGrid />
          <div className="reveal-on-scroll mt-12 px-5 text-center">
            <a href="#book" className={ctaClass}>
              {CTA_LABEL}
            </a>
          </div>
        </section>

        {/* ── Partnership ── */}
        <section className="border-t border-white/10 px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="reveal-on-scroll mx-auto max-w-2xl text-center">
              <Eyebrow>How we work</Eyebrow>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-6xl">A partner, not a supplier.</h2>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
              {PARTNERSHIP.map((p, i) => (
                <div key={p.title} className={`reveal-on-scroll reveal-delay-${i + 1}`}>
                  <div className="h-px w-12 bg-brand-green" />
                  <h3 className="mt-5 text-xl font-semibold">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Founders ── */}
        <section className="bg-white px-5 py-16 text-brand-ink md:py-24">
          <div className="reveal-on-scroll mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-green">Who you&rsquo;ll talk to</p>
            <div className="mt-6 overflow-hidden rounded-3xl">
              <Image
                src="/media/me-jack.jpg"
                alt="Archie Norris and Jack Buster-Weston"
                width={1536}
                height={1024}
                sizes="(min-width: 768px) 768px, 100vw"
                className="w-full object-cover"
              />
            </div>
            <p className="mt-6 font-serif text-2xl md:text-3xl">Archie Norris and Jack Buster-Weston</p>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-brand-ink/70">
              The founders, not a sales rep. Archie brings the funnels, setting and sales side. Jack
              brings the creative eye. Together we build the ads and the journey behind them.
            </p>
          </div>
        </section>

        {/* ── Booking ── */}
        <section id="book" className="scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
            <div className="reveal-on-scroll">
              <Eyebrow>Free funnel and ads review</Eyebrow>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
                Thirty minutes on your numbers.
              </h2>
              <ol className="mt-8 space-y-6">
                {CALL_STEPS.map((s) => (
                  <li key={s.num} className="flex gap-5">
                    <span className="font-serif text-3xl leading-none text-brand-green">{s.num}</span>
                    <div>
                      <p className="text-lg font-semibold">{s.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-white/65">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-10 rounded-2xl border border-brand-green/40 bg-brand-green/[0.08] p-6">
                <p className="text-sm font-semibold text-white">This is for you if&hellip;</p>
                <ul className="mt-4 space-y-3">
                  {FIT.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-white/85">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-green text-[10px] font-bold">
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-white/50">
                  Not a fit yet if the offer hasn&rsquo;t sold, it&rsquo;s low-ticket without a call, or
                  you&rsquo;re after a quick hack. Ads scale what already works.
                </p>
              </div>
            </div>

            <div className="min-w-0 lg:sticky lg:top-24 lg:self-start lg:pt-4">
              <BookCall
                initialSlots={slots}
                copy={{
                  badge: 'Free funnel and ads review · 30 min',
                  heading: 'Free review · 30 min · Google Meet',
                  submit: 'Book my free review →',
                  spendError: 'Pick your monthly ad spend so we can prep the review.',
                  bookedNote: 'Bring your offer and your rough numbers and we’ll take it from there.',
                  source: 'coaches-slots',
                }}
              />
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="px-5 pb-24 pt-20 md:px-8 md:pb-32 md:pt-28">
          <div className="mx-auto max-w-2xl">
            <h2 className="reveal-on-scroll text-center font-serif text-3xl md:text-4xl">questions, answered</h2>
            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {FAQ.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden="true" className="text-brand-green transition-transform duration-200 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{f.a}</p>
                </details>
              ))}
            </div>
            <div className="mt-12 text-center">
              <a href="#book" className={ctaClass}>
                {CTA_LABEL}
              </a>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 px-5 py-8 pb-24 text-center text-xs text-white/40 md:pb-8">
          © {new Date().getFullYear()} Upper Floor · upperfloor.co ·{' '}
          <a href="mailto:info@upperfloor.co" className="hover:text-white">
            info@upperfloor.co
          </a>
        </footer>

        <StickyCta />
      </main>
    </SoundProvider>
  )
}
