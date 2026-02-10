import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Office } from '@/components/office'
import { Services } from '@/components/services'
import {Footer} from '@/components/footer'

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <About />
      <Services />
      <Office />
      <Footer />
    </main>
  )
}
