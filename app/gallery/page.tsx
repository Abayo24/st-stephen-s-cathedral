import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { Gallery } from '@/components/Gallery'
import { PageHeader } from '@/components/ui/PageHeader'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Gallery | ACK St. Stephen's Cathedral Kisumu",
  description: "Photos and images from worship, community life, and the Cathedral grounds at ACK St. Stephen's Cathedral.",
}

export default function GalleryPage() {
  return (
    <>
      <Navigation />
      <main>
        <PageHeader
          label="Life at St. Stephen's"
          title="Photo Gallery"
          subtitle="A glimpse into our vibrant community — worship, fellowship, service, and the beauty of our Cathedral."
          img="https://images.unsplash.com/photo-1508240533216-95f7c358b5b5?w=1600&q=85"
        />
        <Gallery hideHeader />
      </main>
      <Footer />
    </>
  )
}
