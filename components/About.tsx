import Image from 'next/image'
import { Users } from 'lucide-react'
import { CrossOrnament } from './ui/CrossOrnament'
import { SectionHeader } from './ui/SectionHeader'
import { HeraldRule } from './ui/HeraldRule'
import { LEADERSHIP, FOCUS } from '@/lib/data'

const values = ['Prayerfulness', 'Integrity', 'Trustworthiness', 'Compassion', 'Servanthood', 'Excellence']

export function About({ hideHeader = false }: { hideHeader?: boolean }) {
  return (
    <section id="about" className="section-pad bg-cream">
      <div className="container-main">

        {/* History + Mission/Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
          {/* Left */}
          <div>
            {!hideHeader && (
              <>
                <p className="label-tag">Our Heritage</p>
                <h2 className="section-title">About St. Stephen&apos;s</h2>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-10 h-[2px] bg-crimson" />
                  <CrossOrnament color="#B91C2E" size={10} />
                  <div className="w-4 h-[2px] bg-crimson" />
                </div>
              </>
            )}
            <p className="font-body text-base leading-8 text-muted mb-5">
              The ACK St. Stephen&apos;s Cathedral in Kisumu, locally known as <em>&ldquo;Komulo&rdquo;</em> after
              pioneer priest Rev. Reuben Omulo, was originally built in 1913. Established by Anglican
              missionaries, it has grown to become the seat of the Diocese of Maseno South.
            </p>
            <p className="font-body text-base leading-8 text-muted mb-8">
              In obedience to the Great Commission, the Cathedral&apos;s holistic ministry makes disciples,
              proclaims Good News, teaches and baptises new believers, heals communities, challenges
              injustice, and safeguards creation.
            </p>
            <div className="grid grid-cols-2 gap-2">
              {values.map((v, i) => (
                <div
                  key={v}
                  className={`flex items-center gap-2 px-3 py-2.5 bg-white border border-parchment rounded-sm border-l-[3px] ${i % 2 === 0 ? 'border-l-crimson' : 'border-l-royal'}`}
                >
                  <span className="font-ui text-[9px] tracking-[1.5px] uppercase text-navy-mid font-semibold leading-tight">{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div>
            <div className="bg-royal rounded-sm p-6 sm:p-8 mb-4">
              <div className="flex items-center gap-2 mb-4">
                <CrossOrnament color="rgba(255,255,255,0.4)" size={12} />
                <p className="label-tag-light mb-0">Vision</p>
              </div>
              <p className="font-display text-2xl sm:text-3xl italic font-normal text-white leading-relaxed">
                &ldquo;A wholesome Christian ministry for the glory of God.&rdquo;
              </p>
            </div>
            <div className="bg-white p-6 sm:p-8 border border-parchment border-t-[3px] border-t-crimson rounded-sm mb-6">
              <p className="label-tag">Mission</p>
              <p className="font-body text-[0.9rem] leading-8 text-muted">
                To proclaim Christ and to demonstrate the work of the Holy Spirit through worship,
                witnessing, and ministry to the community.
              </p>
            </div>
            <p className="label-tag">Strategic Focus</p>
            <div className="space-y-0">
              {FOCUS.map((f, i) => (
                <div key={f.title} className="py-3.5 border-b border-parchment">
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className={`w-2 h-[2px] flex-shrink-0 ${i % 2 === 0 ? 'bg-crimson' : 'bg-royal'}`} />
                      <div className="font-ui text-[10px] font-semibold text-navy-mid tracking-[1px] leading-tight">{f.title}</div>
                    </div>
                    <div className={`font-display text-[0.8rem] italic flex-shrink-0 ${i % 2 === 0 ? 'text-crimson' : 'text-royal'}`}>
                      {f.verse}
                    </div>
                  </div>
                  <div className="font-body text-[0.78rem] text-muted leading-[1.7] pl-4">{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Leadership */}
        <div className="border-t border-parchment pt-16">
          <SectionHeader label="Our Clergy" title="Cathedral Leadership" centered />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {LEADERSHIP.map((l, i) => (
              <div
                key={i}
                className={`bg-white border border-parchment rounded-sm overflow-hidden transition-shadow duration-300 hover:shadow-lg ${i % 2 === 0 ? 'card-border-crimson' : 'card-border-royal'}`}
              >
                <div className="h-44 relative overflow-hidden">
                  {l.img ? (
                    <Image src={l.img} alt={l.name} fill className="object-cover object-top" sizes="(max-width:640px) 50vw, 25vw" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-royal-dark/90">
                      <Users size={28} className="text-gold/40" />
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <p className={`font-ui text-[8px] tracking-[2px] uppercase mb-1.5 leading-tight ${i % 2 === 0 ? 'text-crimson' : 'text-royal'}`}>
                    {l.role}
                  </p>
                  <div className={`w-4 h-[2px] mb-2 ${i % 2 === 0 ? 'bg-crimson' : 'bg-royal'}`} />
                  <div className="font-display text-[0.95rem] font-medium text-navy-mid leading-snug mb-2">{l.name}</div>
                  <p className="font-body text-[0.72rem] text-muted leading-[1.8]">{l.bio}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Group photo */}
          <div className="mt-6 relative h-56 sm:h-72 rounded-sm overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1585422998873-c23ea9f62c7d?w=1400&q=85" alt="Cathedral community" fill className="object-cover" sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-r from-royal-dark/95 to-navy/70" />
            <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-10 md:px-16">
              <p className="label-tag-light">Community</p>
              <h3 className="font-display text-2xl sm:text-3xl font-normal text-white mb-2">One Family in Christ</h3>
              <p className="font-body text-[0.85rem] text-white/55 leading-7 max-w-sm hidden sm:block">
                Serving the Diocese of Maseno South together, united in worship, mission, and service.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
