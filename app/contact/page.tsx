import { Header } from '@/components/header'
import { ContactHero } from '@/components/contact-hero'
import { ContactOffice } from '@/components/contact-office'
import { Footer } from '@/components/footer'

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <ContactHero />
      <ContactOffice />
      <Footer />
    </main>
  )
}
