/*
  Homepage "apply for free ads" form → Signal.

  Same path as /api/contact: Signal stores the lead in inbound_leads and pings
  #leads in Slack (needs SIGNAL_LEADS_SECRET, already set in Vercel). The form
  collects website, monthly Meta spend and a WhatsApp number, so the lead is
  filed under the brand's domain with no email.
*/

import { NextRequest, NextResponse } from 'next/server'
import { sendLeadToSignal } from '@/lib/leads'

const SPENDS = new Set(['under $5k', '$5k to $20k', '$20k to $50k', '$50k to $100k', '$100k+'])

const clean = (v: unknown, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  }

  // Honeypot filled = a bot. Pretend it worked so it doesn't retry.
  if (clean(body._gotcha)) return NextResponse.json({ success: true })

  const url = clean(body.url)
  const spend = clean(body.spend, 40)
  const phone = clean(body.phone, 40)

  if (!/\S+\.\S+/.test(url) || !SPENDS.has(spend) || !/^\+?[0-9 ()\-]{7,}$/.test(phone)) {
    return NextResponse.json({ error: 'Missing or invalid fields' }, { status: 400 })
  }

  const domain = url.replace(/^https?:\/\//i, '').replace(/^www\./i, '').split('/')[0]

  const ok = await sendLeadToSignal({
    name: `Free ads: ${domain}`,
    company: domain,
    message: [
      'Applied for free ads on the homepage (5 videos + 10 statics).',
      `Website: ${url}`,
      `Monthly Meta spend: ${spend}`,
      `WhatsApp: ${phone}`,
    ].join('\n'),
  })

  if (!ok) {
    console.error('Free ads form: Signal did not take the lead', { domain })
    return NextResponse.json({ error: 'Failed to send' }, { status: 500 })
  }
  return NextResponse.json({ success: true })
}
