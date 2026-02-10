import Image from 'next/image'

export function FullfillingSection() {
  return (
    <section className="bg-background py-16 md:py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="order-2 md:order-1">
          <h2 className="text-5xl md:text-6xl font-normal text-foreground mb-8 leading-tight">
            Live a fulfilling life.
          </h2>
          <p className="text-lg text-foreground mb-6 leading-relaxed">
            Life can be challenging—especially when you're trying to balance your personal and professional life.
          </p>
          <p className="text-lg text-foreground leading-relaxed">
            It's easy to feel like you're alone in facing these challenges, but I want you to know that I'm here to help.
          </p>
        </div>

        {/* Right Image */}
        <div className="order-1 md:order-2">
          <div className="relative w-full h-96 bg-gradient-to-b from-orange-50 to-orange-100 rounded">
            <Image
              src="/images/coffee_flowers.jpg"
              alt="Lifestyle - coffee and flowers"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
