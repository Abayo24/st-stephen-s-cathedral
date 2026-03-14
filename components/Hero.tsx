import Image from 'next/image'
import Link from 'next/link'
import { CrossOrnament } from './ui/CrossOrnament'

export function Hero() {
  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-navy">
      <Image src="https://images.unsplash.com/photo-1548625361-26014dc62102?w=2000&q=85"
        alt="Cathedral interior" fill className="object-cover opacity-20" priority />
      <div className="absolute inset-0 bg-heraldic-hero" />

      <div className="relative z-10 w-full max-w-2xl mx-auto text-center px-4 sm:px-6 pt-20 pb-16 animate-fade-up">

        <div className="flex justify-center items-center gap-4 mb-5">
          <div className="w-10 h-px bg-crimson/70" />
          <CrossOrnament color="#B91C2E" size={13} />
          <div className="w-10 h-px bg-royal/70" />
        </div>

        <p className="font-ui text-[9px] tracking-[3px] uppercase font-semibold text-gold-mid text-center mb-4">
          Together in Christ · Est. 1913
        </p>
        <h1 className="font-display font-light text-[clamp(2.2rem,8vw,5.5rem)] text-white leading-[1.05] -tracking-[0.01em] mb-1">
          A Wholesome
        </h1>
        <h1 className="font-display font-medium italic text-[clamp(2.2rem,8vw,5.5rem)] text-white leading-[1.05] mb-7">
          Christian Ministry
        </h1>

        <div className="flex justify-center items-center gap-3 mb-6">
          <div className="w-7 h-px bg-gold/60" />
          <p className="font-display text-base sm:text-lg font-light italic text-gold-mid tracking-wide">
            For the Glory of God
          </p>
          <div className="w-7 h-px bg-gold/60" />
        </div>

        <p className="font-body text-sm sm:text-base leading-8 text-white/60 max-w-md mx-auto mb-9 px-2">
          ACK St. Stephen&apos;s Cathedral Kisumu — making disciples, restoring communities, and
          safeguarding the integrity of creation since 1913.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <Link href="/services" className="btn-outline-white w-full sm:w-auto text-center">
            Plan Your Visit
          </Link>
          <Link href="/about" className="btn-crimson w-full sm:w-auto text-center">
            Our Story
          </Link>
        </div>
      </div>
    </section>
  )
}
