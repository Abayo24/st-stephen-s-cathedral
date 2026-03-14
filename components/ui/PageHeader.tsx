import Image from 'next/image'
import { CrossOrnament } from './CrossOrnament'

interface PageHeaderProps {
  label: string
  title: string
  subtitle?: string
  img: string
  imgAlt?: string
}

export function PageHeader({ label, title, subtitle, img, imgAlt = '' }: PageHeaderProps) {
  return (
    <div className="relative h-52 sm:h-64 md:h-80 overflow-hidden">
      <Image src={img} alt={imgAlt || title} fill className="object-cover" priority sizes="100vw" />
      {/* Layered overlay: royal blue left → navy centre → crimson right */}
      <div className="absolute inset-0 bg-gradient-to-r from-royal-dark/95 via-navy/85 to-crimson-dark/70" />

      <div className="absolute inset-0 flex flex-col justify-end px-4 sm:px-8 md:px-16 pb-8 sm:pb-10">
        {/* Heraldic divider above label */}
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-px bg-crimson/70" />
          <CrossOrnament color="#B91C2E" size={11} />
          <div className="w-8 h-px bg-royal/60" />
        </div>
        <p className="font-ui text-[9px] tracking-[4px] uppercase font-semibold text-gold-mid mb-2">{label}</p>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal text-white leading-tight mb-2">
          {title}
        </h1>
        {subtitle && (
          <p className="font-body text-sm text-white/55 max-w-xl leading-7 hidden sm:block">{subtitle}</p>
        )}
      </div>
    </div>
  )
}
