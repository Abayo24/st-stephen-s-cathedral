'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { CrossOrnament } from './ui/CrossOrnament'
import { CHURCH } from '@/lib/data'

const links = [
  { label: 'Home',        href: '/' },
  { label: 'About',       href: '/about' },
  { label: 'Services',    href: '/services' },
  { label: 'Ministries',  href: '/ministries' },
  { label: 'Gallery',     href: '/gallery' },
  { label: 'Give',        href: '/give' },
  { label: 'Sermons',     href: '/sermons' },
]

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => { setOpen(false) }, [pathname])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <>
      {/* Diocese ribbon */}
      <div className="bg-royal-dark px-4 py-2 flex justify-between items-center">
        <span className="hidden md:flex items-center gap-2 font-ui text-[9px] tracking-[2px] text-white/50 uppercase truncate">
          <CrossOrnament color="rgba(255,255,255,0.3)" size={10} />
          Anglican Church of Kenya · Diocese of Maseno South
        </span>
        <span className="font-ui text-[9px] tracking-[1.5px] text-white/70 uppercase ml-auto truncate">
          {CHURCH.phone}
        </span>
      </div>

      {/* Main nav */}
      <nav className={`sticky top-0 z-50 border-b-2 border-crimson transition-all duration-300 ${
        scrolled ? 'bg-cream/97 backdrop-blur-sm shadow-sm shadow-crimson/10' : 'bg-white'
      }`}>
        <div className="container-main flex items-center justify-between h-[68px] px-4 sm:px-6">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0 min-w-0">
            <Image src="/logo.png" alt="ACK St. Stephen's Cathedral Crest" width={48} height={48}
              className="object-contain drop-shadow-sm flex-shrink-0" priority />
            <div className="text-left min-w-0">
              <div className="font-display text-[16px] sm:text-[18px] font-medium text-navy-mid leading-tight truncate">
                St. Stephen&apos;s Cathedral
              </div>
              <div className="font-ui text-[7px] sm:text-[8px] tracking-[2px] sm:tracking-[3px] uppercase text-royal mt-0.5">
                Kisumu · Est. 1913
              </div>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center flex-shrink-0">
            {links.filter(l => l.href !== '/give').map((l) => (
              <Link key={l.href} href={l.href}
                className={`px-3 font-ui text-[10px] tracking-[1.5px] uppercase transition-colors duration-200 border-b-2 pb-1 ${
                  isActive(l.href)
                    ? 'text-crimson border-crimson font-semibold'
                    : 'text-muted border-transparent hover:text-royal hover:border-royal/30'
                }`}>
                {l.label}
              </Link>
            ))}
            <Link href="/give" className="btn-crimson ml-3 !py-2 !px-5">Give</Link>
          </div>

          {/* Mobile burger */}
          <button onClick={() => setOpen(!open)} className="lg:hidden text-crimson p-1 flex-shrink-0" aria-label="Toggle menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden bg-white border-t border-parchment px-4 pb-4">
            {links.map((l) => (
              <Link key={l.href} href={l.href}
                className={`block w-full text-left font-ui text-[10px] tracking-[2px] uppercase py-3 border-b border-ivory last:border-0 ${
                  isActive(l.href) ? 'text-crimson font-semibold' : 'text-muted'
                }`}>
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </>
  )
}
