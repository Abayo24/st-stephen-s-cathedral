import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { Services } from '@/components/Services'
import { PageHeader } from '@/components/ui/PageHeader'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Services | ACK St. Stephen's Cathedral Kisumu",
  description: "Sunday service times, Holy Communion schedule, and weekly worship programme at ACK St. Stephen's Cathedral.",
}

export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <main>
        <PageHeader
          label="Join Us for Worship"
          title="Service Schedule"
          subtitle="Multiple Sunday congregations welcoming everyone — adults, youth, children, and the deaf community."
          img="https://images.unsplash.com/photo-1604882437012-42d0db2d71fe?w=1600&q=85"
        />
        <Services hideHeader />
      </main>
      <Footer />
    </>
  )
}
