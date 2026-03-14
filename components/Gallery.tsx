import Image from 'next/image'
import { SectionHeader } from './ui/SectionHeader'

const cells = [
  { cat: 'Exterior · Architectural', title: "St. Stephen's Cathedral",   img: '/exterior.jpg', tall: true },
  { cat: 'Lake Victoria',            title: 'Kisumu at Sunrise',          img: '/lake.jpg',  tall: false },
  { cat: 'Worship',                  title: 'Cathedral Choir',            img: '/choir.jpg',  tall: false },
  { cat: 'Sacraments',               title: 'Holy Communion',             img: '/holy communion.jpg',  tall: false },
  { cat: 'Community',                title: 'Youth Fellowship',           img: '/youth.jpg',  tall: false },
  { cat: 'Interior',                 title: 'Stained Glass',              img: '/aerial.jpg',  tall: false },
]

export function Gallery({ hideHeader = false }: { hideHeader?: boolean }) {
  return (
    <section id="gallery" className="section-pad bg-white">
      <div className="container-main">
        {!hideHeader && <SectionHeader label="Life at St.'s" title="A Living, Vibrant Community" centered className="mb-10" />}

        {/* Mobile: single column stack */}
        <div className="flex flex-col gap-2.5 sm:hidden">
          {cells.map((c, i) => (
            <GalleryCell key={i} {...c} className="h-52" />
          ))}
        </div>

        {/* Tablet: 2-col simple grid */}
        <div className="hidden sm:grid lg:hidden grid-cols-2 gap-2.5">
          {cells.map((c, i) => (
            <GalleryCell key={i} {...c} className="h-56" />
          ))}
        </div>

        {/* Desktop: bento grid */}
        <div className="hidden lg:grid grid-cols-4 gap-2.5" style={{ gridTemplateRows: '280px 280px' }}>
          {/* Large featured cell */}
          <div className="col-span-2 row-span-2 relative img-zoom rounded-sm overflow-hidden bg-parchment">
            <Image src={cells[0].img} alt={cells[0].title} fill className="object-cover" sizes="50vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 w-[3px] h-2/5 bg-crimson" />
            <CellCaption cat={cells[0].cat} title={cells[0].title} />
          </div>
          {/* 4 small cells */}
          {cells.slice(1, 5).map((c, i) => (
            <div key={i} className="col-span-1 row-span-1 relative img-zoom rounded-sm overflow-hidden bg-parchment">
              <Image src={c.img} alt={c.title} fill className="object-cover" sizes="25vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 w-[3px] h-2/5 bg-crimson" />
              <CellCaption cat={c.cat} title={c.title} />
            </div>
          ))}
          {/* Wide bottom cell */}
          <div className="col-span-2 row-span-1 relative img-zoom rounded-sm overflow-hidden bg-parchment">
            <Image src={cells[5].img} alt={cells[5].title} fill className="object-cover" sizes="50vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 w-[3px] h-2/5 bg-crimson" />
            <CellCaption cat={cells[5].cat} title={cells[5].title} />
          </div>
        </div>

        {/* Drone + Interior row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-2.5">
          {[
            { label: 'Aerial View', title: 'Cathedral Compound', img: '/aerial.jpg', from: 'from-royal-dark/90', to: 'to-navy/80' },
            { label: 'Interior',    title: 'The Sacred Nave',    img: 'https://images.unsplash.com/photo-1473177104440-ffee2f376098?w=1000&q=80', from: 'from-navy/85',       to: 'to-navy/50' },
          ].map((c, i) => (
            <div key={i} className="relative h-36 sm:h-40 rounded-sm overflow-hidden">
              <Image src={c.img} alt={c.title} fill className="object-cover" sizes="50vw" />
              <div className={`absolute inset-0 bg-gradient-to-r ${c.from} ${c.to}`} />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                <div className="font-ui text-[8px] tracking-[3px] uppercase text-gold mb-1">{c.label}</div>
                <div className="font-display text-base sm:text-lg font-medium text-white">{c.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function GalleryCell({ cat, title, img, className = '' }: { cat: string; title: string; img: string; tall?: boolean; className?: string }) {
  return (
    <div className={`relative img-zoom rounded-sm overflow-hidden bg-parchment ${className}`}>
      <Image src={img} alt={title} fill className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 w-[3px] h-2/5 bg-crimson" />
      <CellCaption cat={cat} title={title} />
    </div>
  )
}

function CellCaption({ cat, title }: { cat: string; title: string }) {
  return (
    <div className="absolute bottom-0 left-0 p-4 sm:p-5">
      <div className="font-ui text-[7px] sm:text-[8px] tracking-[2px] sm:tracking-[3px] uppercase text-gold-mid mb-1">{cat}</div>
      <div className="font-display text-base sm:text-lg lg:text-xl font-medium text-white leading-tight">{title}</div>
    </div>
  )
}
