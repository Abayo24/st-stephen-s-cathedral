import Image from 'next/image'
import { Shield, Heart, Users, BookOpen, Music, Accessibility } from 'lucide-react'
import { SectionHeader } from './ui/SectionHeader'
import { MINISTRIES } from '@/lib/data'

const icons = [Shield, Heart, Users, BookOpen, Music, Accessibility]

export function Ministries({ hideHeader = false }: { hideHeader?: boolean }) {
  return (
    <section id="ministries" className="section-pad bg-white">
      <div className="container-main">
        {!hideHeader && (
          <SectionHeader
            label="Get Involved"
            title="Our Ministries & Fellowships"
            subtitle="Find your place to serve, grow, and connect within the Cathedral family."
            centered
          />
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0.5">
          {MINISTRIES.map((m, i) => {
            const Icon = icons[i]
            return (
              <div key={i} className="relative h-72 sm:h-80 overflow-hidden group cursor-pointer">
                <Image src={m.img} alt={m.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" />
                
                {/* 1. Strengthened the background gradient to provide a solid base for the text */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/60 to-black/20" />
                
                <div className={`absolute top-4 left-4 w-10 h-10 rounded-sm flex items-center justify-center z-10 shadow-md ${i % 2 === 0 ? 'bg-crimson' : 'bg-royal'}`}>
                  <Icon size={17} className="text-white" />
                </div>
                
                <div className={`absolute bottom-0 left-0 w-[3px] h-[30%] z-10 ${i % 2 === 0 ? 'bg-crimson' : 'bg-royal'}`} />
                
                {/* Ensure the text container takes full width for proper gradient/shadow scaling */}
                <div className="absolute bottom-0 left-0 p-5 sm:p-6 z-10 w-full pr-8">
                  
                  {/* 2. Added drop-shadows and increased brightness of the abbreviation */}
                  <div className={`font-ui text-[8px] tracking-[3px] uppercase mb-1.5 drop-shadow-md font-semibold ${i % 2 === 0 ? 'text-red-100' : 'text-blue-100'}`}>
                    {m.abbr}
                  </div>
                  
                  <div className="font-display text-xl sm:text-2xl font-medium text-white mb-1.5 leading-tight drop-shadow-lg">
                    {m.name}
                  </div>
                  
                  {/* 3. Increased text opacity from /65 to /90 for much better readability */}
                  <p className="font-body text-[0.78rem] text-white/90 leading-[1.7] drop-shadow-md">
                    {m.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}