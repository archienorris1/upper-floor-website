import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Home from '@/components/home/Home'

// The rebrand kit is Inter only (display 500/600, body 400). Loaded here so the
// other pages keep their own fonts until they're redesigned.
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-inter', display: 'swap' })

export const metadata: Metadata = {
  title: { absolute: 'Upper Floor | Ecom Creative Agency' },
  description:
    'Ads people stop for. Creative strategy, UGC, AI video and statics for ecom brands, delivered every week. Apply for 5 free videos and 10 free statics.',
  alternates: { canonical: '/' },
}

export default function Page() {
  return (
    <main className={inter.variable}>
      <Home />
    </main>
  )
}
