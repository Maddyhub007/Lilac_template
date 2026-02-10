import Link from 'next/link'
import Image from 'next/image'

export function HeroSection() {
  return (
    <section className="bg-background py-12 md:py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="flex flex-col justify-center">
          <h1 className="text-5xl md:text-6xl font-normal text-foreground leading-tight mb-6">
            Live your life in full bloom
          </h1>
          <p className="text-lg text-foreground mb-8">
            Therapy for Adults in Minneapolis, MN.
          </p>
          <Link
            href="contact"
            className="w-fit px-8 py-3 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
          >
            CONNECT WITH ME
          </Link>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <div className="relative w-64 h-96 md:w-72 md:h-96 rounded-full overflow-hidden bg-gradient-to-b from-blue-100 to-blue-50">
            <Image
              src="/images/hero-img.jpg"
              alt="Lilac flowers"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
