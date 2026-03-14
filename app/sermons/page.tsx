import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { Sermons } from '@/components/Sermons'
import { PageHeader } from '@/components/ui/PageHeader'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Sermons | ACK St. Stephen's Cathedral Kisumu",
  description: "Watch and listen to sermons and messages from ACK St. Stephen's Cathedral Kisumu. Live on Facebook every Sunday.",
}

export default function SermonsPage() {
  return (
    <>
      <Navigation />
      <main>
        <PageHeader
          label="The Word"
          title="Sermons & Messages"
          subtitle="Be fed by the Word of God through our sermon archive and weekly Facebook Live stream every Sunday."
          img="https://images.unsplash.com/photo-1473177104440-ffee2f376098?w=1600&q=85"
        />
        <Sermons hideHeader />
      </main>
      <Footer />
    </>
  )
}
