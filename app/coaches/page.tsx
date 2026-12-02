/* eslint-disable @next/next/no-img-element */

import type { Metadata } from 'next'
import Image from 'next/image'
import StatNumber from '@/components/site/StatNumber'
import { SoundProvider } from '@/components/site/SoundVideo'
import WorkGrid from '../workwithus/WorkGrid'
import FormatGrid from '../workwithus/FormatGrid'
import BookCall from '../workwithus/BookCall'
import StickyCta from '../workwithus/StickyCta'
import { freeSlots } from '@/lib/cal-api'

/*
  Landing page for coaches and consultants. Same shape as /workwithus:
  self-contained (no nav, no links out), one job, which is booking the call.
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
  { value: 150, prefix: '$', suffix: 'M+', label: 'in client revenue I had a hand in', source: 'AdClients' },
  { value: 1, prefix: '$', suffix: 'M+', label: 'earned through AdClients training and coaching', source: '7 Figure Award' },
  { value: 5, suffix: '+ yrs', label: 'running setting and sales for coaches', source: 'Head of setting' },
]

const FIT = [
  'You have a high-ticket offer that already sells, ideally £5k and up.',
  'You sell on calls, whether you take them yourself or have a sales team.',
  'You are ready to put real budget behind paid ads and scale.',
  'You want a partner in the numbers, not just someone to press buttons.',
]

const NOT_FIT = [
  'You have not sold your offer yet, or are still working out what it is.',
  'Your main offer is low-ticket and sold without a call.',
  'You are after a quick hack or the cheapest option going.',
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

        {/* ── Hero + booking ── */}
        <section className="relative overflow-hidden">
          <video
            className="hero-zoom absolute inset-0 h-full w-full object-cover opacity-50"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/media/hero-poster.jpg"
          >
            <source src="/media/hero.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-brand-ink/70 via-brand-ink/60 to-brand-ink" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(27,138,63,0.25),transparent_60%)]" />

          <div className="relative z-10 mx-auto max-w-2xl px-4 pb-4 pt-20 md:px-8 md:pt-32">
            <div className="text-center">
              <p className="hero-load hero-load-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60">
                For coaches and consultants with a proven offer
              </p>
              <h1 className="hero-load hero-load-2 mt-3 text-balance font-serif text-[2rem] leading-[1.08] tracking-headline md:mt-4 md:text-5xl">
                Scale your offer with people who&rsquo;ve sat on your side of the call.
              </h1>
              <p className="hero-load hero-load-3 mx-auto mt-3 max-w-md text-[15px] leading-snug text-white/75 md:mt-4 md:text-base">
                Ads, creative, scripts and funnels, from the former head of setting at AdClients,
                where clients generated over $150 million.
              </p>
            </div>

            <div id="book" className="hero-load hero-load-4 mt-5 scroll-mt-24 md:mt-8">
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

        {/* ── Fit check ── */}
        <section className="px-4 pb-16 pt-10 md:px-8 md:pb-24 md:pt-14">
          <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2 md:gap-5">
            <div className="rounded-2xl border border-brand-green/40 bg-brand-green/[0.08] p-6 md:p-7">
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
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-7">
              <p className="text-sm font-semibold text-white">It&rsquo;s not for you (yet) if&hellip;</p>
              <ul className="mt-4 space-y-3">
                {NOT_FIT.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-white/65">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/15 text-[10px] font-bold">
                      ✕
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-white/45">
                Ads scale what already works. Get the offer selling first and we would love to talk.
              </p>
            </div>
          </div>
        </section>

        {/* ── The background ── */}
        <section className="border-t border-white/10 px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-16">
            <div className="reveal-on-scroll mx-auto w-full max-w-sm overflow-hidden rounded-3xl md:max-w-none">
              <Image
                src="/media/adclients-7-figure-award.jpg"
                alt="AdClients 7 Figure Club award presented to Archie Norris"
                width={900}
                height={1200}
                sizes="(min-width: 768px) 480px, 384px"
                className="aspect-[4/5] w-full object-cover object-[50%_45%]"
              />
            </div>
            <div className="reveal-on-scroll">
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

          <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-y-10 sm:grid-cols-3 sm:gap-x-6 md:mt-20">
            {STATS.map((s, i) => (
              <div key={s.label} className={`reveal-on-scroll reveal-delay-${i + 1} text-center`}>
                <p className="font-serif text-5xl leading-none text-white md:text-6xl">
                  <StatNumber value={s.value} prefix={s.prefix} suffix={s.suffix} />
                </p>
                <p className="mx-auto mt-3 max-w-[16rem] text-sm text-white/70">{s.label}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.15em] text-white/40">{s.source}</p>
              </div>
            ))}
          </div>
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

        {/* ── Work ── */}
        <section className="py-10 md:py-16">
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

        {/* ── What happens on the call ── */}
        <section className="px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-xl">
            <div className="reveal-on-scroll">
              <Eyebrow>What happens on the call</Eyebrow>
              <h2 className="mt-4 font-serif text-3xl leading-tight md:text-5xl">three steps, thirty minutes</h2>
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
