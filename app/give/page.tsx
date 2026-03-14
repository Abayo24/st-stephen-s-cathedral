import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { Giving } from '@/components/Giving'
import { PageHeader } from '@/components/ui/PageHeader'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Give | ACK St. Stephen's Cathedral Kisumu",
  description: "Support the ministry of ACK St. Stephen's Cathedral through tithes, offerings, and bank transfers.",
}

export default function GivePage() {
  return (
    <>
      <Navigation />
      <main>
        <PageHeader
          label="Stewardship"
          title="Tithes & Offerings"
          subtitle="Give cheerfully and support the work of God through M-Pesa or bank transfer to any of our accounts."
          img="https://images.unsplash.com/photo-1510025842073-3ea46f82d3b2?w=1600&q=85"
        />
        <Giving hideHeader />
      </main>
      <Footer />
    </>
  )
}
