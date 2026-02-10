import { Header } from '@/components/header'
import { BlogHero } from '@/components/blog-hero'
import { BlogGrid } from '@/components/blog-grid'
import { NewsletterSection } from '@/components/newsletter-section'
import { Footer } from '@/components/footer'

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <BlogHero />
      <BlogGrid />
      <NewsletterSection />
      <Footer />
    </main>
  )
}
