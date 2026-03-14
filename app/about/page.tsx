import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { About } from '@/components/About'
import { PageHeader } from '@/components/ui/PageHeader'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "About Us | ACK St. Stephen's Cathedral Kisumu",
  description: "Learn about the history, vision, mission, and leadership of ACK St. Stephen's Cathedral Kisumu.",
}

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main>
        <PageHeader
          label="Our Heritage"
          title="About St. Stephen's"
          subtitle="Over a century of Anglican faith, community service, and holistic ministry in Kisumu."
          img="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=1600&q=85"
        />
        <About hideHeader />
      </main>
      <Footer />
    </>
  )
}
