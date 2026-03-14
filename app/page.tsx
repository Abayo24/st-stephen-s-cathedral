import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/Hero'
import { StatsBand } from '@/components/StatsBand'
import { Welcome } from '@/components/Welcome'
import { Gallery } from '@/components/Gallery'
import { Services } from '@/components/Services'
import { About } from '@/components/About'
import { Ministries } from '@/components/Ministries'
import { Giving } from '@/components/Giving'
import { Sermons } from '@/components/Sermons'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <StatsBand />
        <Welcome />
        <Gallery />
        <Services />
        <About />
        <Ministries />
        <Giving />
        <Sermons />
      </main>
      <Footer />
    </>
  )
}
