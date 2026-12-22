/**
 * Everything the homepage shows, in one place. Media lives in public/media/home/
 * (540x960 web cuts of the portfolio clips + posters, statics, logos).
 * Same rule as /media/portfolio: never overwrite a file in place, add a new name.
 */

const M = (f: string) => `/media/home/${f}`

export type Vid = { key: string; v: string; p: string; client: string; kind: string; badge: string }

/** Brand-level stats, shown as a pill on that brand's lead video. */
const BADGE: Record<string, string> = {
  'mello-1': '£130k spend',
  'aurora-11': '$700k revenue',
  'truefuels-5': '3.6× ROAS',
  'toastybody-1': '4× ROAS',
}

const vid = (key: string, client: string, kind: string): Vid => ({
  key,
  v: M(`v-${key}.mp4`),
  p: M(`p-${key}.jpg`),
  client,
  kind,
  badge: BADGE[key] ?? '',
})

export const REEL: Vid[] = [
  vid('mello-1', 'Mello', 'AI story'),
  vid('im8-1', 'IM8', 'AI UGC'),
  vid('lumin-1', 'Lumin', 'drama'),
  vid('truefuels-5', 'True Fuels', 'founder-style'),
  vid('im8-4', 'IM8', 'notes app'),
  vid('aurora-11', 'Aurora', 'UGC'),
  vid('im8-2', 'IM8', 'AI UGC'),
  vid('somerwell-1', 'Somerwell', 'UGC'),
  vid('mello-2', 'Mello', 'animated'),
  vid('im8-5', 'IM8', 'native format'),
  vid('ion8-1', 'ION8', 'podcast-style'),
  vid('dc-1', 'Dissertation Collective', 'animated'),
  vid('im8-3', 'IM8', 'AI UGC'),
  vid('fastframe-7', 'Fastframe', 'brand film'),
  vid('mello-3', 'Mello', 'illustrated'),
  vid('aurora-12', 'Aurora', 'UGC'),
  vid('truefuels-6', 'True Fuels', 'cinematic'),
  vid('toastybody-1', 'ToastyBody', 'product'),
]

const byKey = (k: string) => REEL.find((r) => r.key === k)!

export const HERO: (Vid & { tilt: string })[] = [
  ['im8-1', '-3deg'],
  ['mello-1', '2deg'],
  ['lumin-1', '-1.5deg'],
  ['aurora-11', '3deg'],
  ['truefuels-5', '-2deg'],
].map(([k, tilt]) => ({ ...byKey(k), tilt }))

export type Logo = { src: string; alt: string; h: number }
const logo = (file: string, alt: string, h: number): Logo => ({ src: M(file), alt, h })

export const LOGOS: Logo[] = [
  logo('logo-mello.png', 'Mello', 34),
  logo('logo-im8.png', 'IM8', 24),
  logo('logo-lumin.png', 'Lumin', 22),
  logo('logo-true-fuels.png', 'True Fuels', 24),
  logo('logo-aurora.png', 'Aurora', 22),
  logo('logo-toastybody.png', 'ToastyBody', 26),
  logo('logo-glasselle.png', 'Glasselle', 30),
  logo('logo-somerwell.png', 'Somerwell', 40),
  logo('logo-fastframe.svg', 'Fastframe', 22),
  logo('logo-ion8.png', 'ION8', 40),
  logo('logo-kelv.png', 'Kelv', 28),
  logo('logo-dissertation-collective.png', 'Dissertation Collective', 32),
  logo('logo-nootropict.png', 'Nootropict', 22),
  logo('logo-fidgie.png', 'Fidgie', 34),
]

export type Static = { src: string; alt: string }
const statics = (slug: string, name: string, n: number): Static[] =>
  Array.from({ length: n }, (_, i) => ({
    src: M(`static-${slug}-${String(i + 1).padStart(2, '0')}.jpg`),
    alt: `${name} static ad ${i + 1}`,
  }))

export type Brand = {
  key: string
  name: string
  logo: string
  lh: number
  stat: string
  label: string
  made: string
  client: string
  ads: Static[]
}

export const BRANDS: Record<string, Brand> = {
  mello: {
    key: 'mello', name: 'Mello', client: 'Mello', logo: M('logo-mello.png'), lh: 40, stat: '£130k',
    label: 'in Meta ad spend in 30 days',
    made: 'What we make: AI story, animated and illustrated video, plus weekly statics for the UK and US.',
    ads: statics('mello', 'Mello', 12),
  },
  tf: {
    key: 'tf', name: 'True Fuels', client: 'True Fuels', logo: M('logo-true-fuels.png'), lh: 30, stat: '3.6×',
    label: 'ROAS',
    made: 'What we made: founder-style and cinematic video, plus product statics.',
    ads: statics('true-fuels', 'True Fuels', 6),
  },
  aurora: {
    key: 'aurora', name: 'Aurora', client: 'Aurora', logo: M('logo-aurora.png'), lh: 28, stat: '$700k',
    label: 'in revenue in 30 days',
    made: 'What we make: UGC video and weekly statics.',
    ads: statics('aurora', 'Aurora', 6),
  },
  toasty: {
    key: 'toasty', name: 'ToastyBody', client: 'ToastyBody', logo: M('logo-toastybody.png'), lh: 32, stat: '4×',
    label: 'ROAS on $25k spend',
    made: 'What we made: product video and statics for the winter season.',
    ads: statics('toastybody', 'ToastyBody', 6),
  },
}

export const RESULTS = ['mello', 'tf', 'aurora', 'toasty'].map((k) => BRANDS[k])

/** Statics marquee: brands interleaved so no two of the same sit side by side. */
export const STATICS: Static[] = (() => {
  const lists = [...RESULTS.map((b) => [...b.ads]), statics('glasselle', 'Glasselle', 5)]
  const out: Static[] = []
  for (let n = 0; lists.some((l) => l.length); n++) {
    const l = lists[n % lists.length]
    if (l.length) out.push(l.shift()!)
  }
  return out
})()

/** Verbatim from client Slack channels. Never reword: trim only. */
export const QUOTES = [
  { dark: true, r: '-2deg', y: '0px', brand: 'ToastyBody', logo: M('logo-toastybody.png'), lh: 20, who: 'James', pre: 'Whatever you guys have done here is absolutely ripping\u2026 ', hi: 'it was running like a 10x ROAS.', post: ' It\u2019s absolutely printing.' },
  { dark: false, r: '1.5deg', y: '34px', brand: 'Mello', logo: M('logo-mello.png'), lh: 24, who: 'Kirsty', pre: 'Hey guys, ', hi: 'love the videos, the actual content is great', post: '' },
  { dark: true, r: '-1deg', y: '-6px', brand: 'True Fuels', logo: M('logo-true-fuels.png'), lh: 18, who: 'Francisco', pre: '', hi: 'Perfect direction of the visuals,', post: ' i like the use of subtitles' },
  { dark: true, r: '2deg', y: '10px', brand: 'Somerwell', logo: M('logo-somerwell.png'), lh: 30, who: 'Armaan', pre: 'Just saw the ad and ', hi: 'it looks great', post: '' },
  { dark: false, r: '-1.5deg', y: '26px', brand: 'Dissertation Collective', logo: M('logo-dissertation-collective.png'), lh: 26, who: 'Amy', pre: '', hi: 'Love the new animations!', post: ' Thanks so much!' },
]

export const WHY = [
  { name: 'creative strategy', line: 'Every batch starts from research: your reviews, your customers\u2019 words and what\u2019s scaling in your category.' },
  { name: 'editing in-house', line: 'Pacing, captions, sound and hooks, cut by people with taste. Never outsourced.' },
  { name: 'agentic feedback loops', line: 'Our own AI systems read your results and notes, and feed them straight into the next brief.' },
  { name: 'quality at volume', line: 'Videos and statics every week, in every size Meta needs, without the quality dropping off.' },
  { name: 'always on trend', line: 'We track the formats moving across the whole market and rebuild the ones that suit your brand.' },
  { name: 'competitors + winners', line: 'We watch your direct competitors\u2019 live ads and make fresh variations of your winners before they tire.' },
]

export const STEPS = [
  { n: '01', when: 'week one', name: 'research', line: 'Your reviews, your competitors\u2019 live ads and what\u2019s scaling in your category.' },
  { n: '02', when: 'every monday', name: 'brief', line: 'Concepts and scripts for the week, built from the research and what\u2019s already working in your account.' },
  { n: '03', when: 'every week', name: 'make', line: 'Videos and statics delivered ready to launch, in every size Meta needs.' },
  { n: '04', when: 'all week, every week', name: 'check in', line: 'Feedback and check-ins with us throughout the week, plus a review call every two weeks. Your results and notes shape every next batch.' },
]

export const FAQ = [
  { q: 'what does it cost?', a: 'Monthly plans start at $2k, rolling, with weekly batches of videos and statics. We\u2019ll quote properly on the call once we know your volume.' },
  { q: 'do you run our ads?', a: 'No. We\u2019re purely creative. Your team or your media buyer runs the account, and we make what goes into it.' },
  { q: 'who is it for?', a: 'Ecom brands running 40+ live ads on Meta and launching 10+ new ones a month. That\u2019s where a fresh batch every week pays off fastest.' },
  { q: 'is there a contract?', a: 'No. Plans are monthly and rolling. We\u2019d rather keep you with results than paperwork.' },
  { q: 'how fast do we get ads?', a: 'Your free sample comes first. Once you\u2019re on a plan, a new batch lands every week.' },
]

export const TICKER = Array.from({ length: 3 }, () => [
  '5 videos + 10 statics, free',
  '✦',
  'see your brand before you pay',
  '✦',
]).flat()

export const SPEND_OPTIONS = ['under $5k', '$5k to $20k', '$20k to $50k', '$50k to $100k', '$100k+']

export const WORDMARK_BLACK = M('wordmark-black.png')
export const WORDMARK_ORANGE = M('wordmark-orange.png')
export const FOUNDER_ARCHIE = M('founder-archie.jpg')
export const FOUNDER_JACK = M('founder-jack.jpg')
