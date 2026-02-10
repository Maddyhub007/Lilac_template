import { Header } from '@/components/header'
import { HeroSection } from '@/components/hero-section'
import { IntroSection } from '@/components/intro-section'
import { FullfillingSection } from '@/components/fulfilling-section'
import { SpecialtiesSection } from '@/components/specialties-section'
import { AloneSection } from '@/components/alone-section'
import { FAQSection } from '@/components/faq-section'
import { BackgroundSection } from '@/components/background-section'
import { CTASection } from '@/components/cta-section'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <FullfillingSection />
      <SpecialtiesSection />
      <AloneSection />
      <IntroSection />
      <FAQSection />
      <BackgroundSection />
      <CTASection />
      <Footer />
    </main>
  )
}
