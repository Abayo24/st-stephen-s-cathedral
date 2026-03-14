import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { Ministries } from '@/components/Ministries'
import { PageHeader } from '@/components/ui/PageHeader'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Ministries | ACK St. Stephen's Cathedral Kisumu",
  description: "Explore our active fellowships and ministries: KAMA, Mothers Union, Youth, Sunday School, Choir, and Deaf Ministry.",
}

export default function MinistriesPage() {
  return (
    <>
      <Navigation />
      <main>
        <PageHeader
          label="Get Involved"
          title="Ministries & Fellowships"
          subtitle="Find your place to serve, grow, and connect within the Cathedral family of over nine active ministries."
          img="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1600&q=85"
        />
        <Ministries hideHeader />
      </main>
      <Footer />
    </>
  )
}
