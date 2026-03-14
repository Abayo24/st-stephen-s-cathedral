'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { CrossOrnament } from './ui/CrossOrnament'
import { SectionHeader } from './ui/SectionHeader'
import { ACCOUNTS, CHURCH } from '@/lib/data'

export function Giving({ hideHeader = false }: { hideHeader?: boolean }) {
  const [active, setActive] = useState(ACCOUNTS[0].id)
  const [copied, setCopied] = useState<number | null>(null)

  const acc = ACCOUNTS.find((a) => a.id === active)!

  const copy = (text: string, id: number) => {
    navigator.clipboard.writeText(text).catch(() => {})
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <section id="give" className="section-pad bg-ivory">
      <div className="container-md">
        {!hideHeader && <SectionHeader label="Stewardship" title="Tithes & Offerings" centered />}
        <p className="font-display text-xl sm:text-2xl italic text-muted text-center max-w-md mx-auto mb-10">
          &ldquo;Commit your work to the Lord, and your plans will be established.&rdquo; — Proverbs 16:3
        </p>

        <div className="bg-white border border-parchment border-t-[3px] border-t-crimson rounded-sm overflow-hidden shadow-sm">
          {/* Tabs — scrollable on very small screens */}
          <div className="overflow-x-auto no-scrollbar bg-cream border-b border-parchment">
            <div className="flex min-w-max">
              {ACCOUNTS.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setActive(a.id)}
                  className={`px-4 py-3.5 font-ui text-[9px] tracking-[1.5px] uppercase font-semibold whitespace-nowrap transition-all duration-200 border-b-2 ${
                    active === a.id
                      ? 'bg-white text-crimson border-crimson'
                      : 'text-muted border-transparent hover:text-navy-mid'
                  }`}
                >
                  {a.tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left: details */}
            <div className="p-6 sm:p-8 md:p-10">
              <p className="label-tag">{acc.tab} Fund</p>
              <p className="font-body text-[0.88rem] text-muted leading-8 mb-7">{acc.purpose}</p>

              {/* M-Pesa */}
              <div className="bg-royal rounded-sm p-6 mb-4">
                <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                  <p className="label-tag-light mb-0">M-Pesa Paybill</p>
                  <span className="font-ui text-[8px] tracking-[2px] bg-gold text-white px-2.5 py-1 rounded-sm uppercase">
                    Fastest
                  </span>
                </div>
                <div className="font-display text-4xl sm:text-5xl font-light text-white tracking-[0.05em]">
                  {CHURCH.paybill}
                </div>
                <p className="font-ui text-[9px] tracking-[2px] text-white/50 mt-1.5">
                  Account: <span className="text-gold-mid font-semibold">{acc.paybill}</span>
                </p>
              </div>

              {/* Bank details */}
              <div className="border border-parchment rounded-sm overflow-hidden">
                <div className="bg-cream px-4 py-2.5 border-b border-parchment">
                  <p className="label-tag mb-0">Bank Transfer Details</p>
                </div>
                <div className="p-4 sm:p-5">
                  {[
                    ['Bank', acc.bank],
                    ['Branch', acc.branch],
                    ['Account Name', acc.name],
                    ['Swift / BIC', acc.swift],
                  ].map(([k, v]) => (
                    <div key={k} className="flex flex-col sm:grid sm:grid-cols-[90px_1fr] gap-0.5 sm:gap-2 py-2 border-b border-ivory last:border-0">
                      <span className="font-ui text-[8px] tracking-[2px] uppercase text-faint font-semibold">{k}</span>
                      <span className="font-body text-[0.8rem] text-navy break-words">{v}</span>
                    </div>
                  ))}

                  {/* Account number + copy */}
                  <div className="mt-4 bg-cream border border-parchment rounded-sm p-3 flex items-center justify-between gap-3 flex-wrap">
                    <div className="min-w-0">
                      <div className="font-ui text-[8px] tracking-[3px] uppercase text-muted mb-1">Account Number</div>
                      <div className="font-mono text-lg sm:text-xl font-bold text-navy-mid tracking-[0.04em] break-all">
                        {acc.number}
                      </div>
                    </div>
                    <button
                      onClick={() => copy(acc.number, acc.id)}
                      className={`flex-shrink-0 border border-parchment rounded-sm px-3 py-1.5 flex items-center gap-1.5 transition-colors duration-200 ${
                        copied === acc.id ? 'bg-green-50 border-green-200' : 'bg-ivory hover:bg-parchment'
                      }`}
                    >
                      {copied === acc.id ? (
                        <>
                          <Check size={13} className="text-green-700" />
                          <span className="font-ui text-[8px] tracking-[2px] uppercase text-green-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} className="text-muted" />
                          <span className="font-ui text-[8px] tracking-[2px] uppercase text-muted">Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: quote panel — hidden on mobile */}
            <div className="relative hidden md:block min-h-[400px] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1510025842073-3ea46f82d3b2?w=800&q=80"
                alt="Congregation giving offering"
                fill
                className="object-cover"
                sizes="50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-royal-dark/95 to-navy/90" />
              <div className="relative z-10 p-8 lg:p-10 h-full flex flex-col justify-center">
                <CrossOrnament color="#B91C2E" size={22} className="mb-6" />
                <p className="label-tag-light">Why We Give</p>
                <div className="w-9 h-[2px] bg-crimson mb-6" />
                <blockquote className="font-display text-xl lg:text-2xl italic font-light text-white leading-[1.75] mb-5">
                  &ldquo;Each of you should give what you have decided in your heart to give, not
                  reluctantly or under compulsion, for God loves a cheerful giver.&rdquo;
                </blockquote>
                <cite className="font-ui text-[9px] tracking-[3px] uppercase text-gold not-italic">
                  — 2 Corinthians 9:7
                </cite>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
