import Image from 'next/image'

export function BlogHero() {
  return (
    <section className="bg-background py-16 md:py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="flex justify-center md:justify-start">
            <div className="w-80 h-80 relative rounded-full overflow-hidden border-8 border-primary">
              <Image
                src="/images/blog.jpg"
                alt="Blog hero"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-light text-foreground">
              The Lilac Blog
            </h1>
            <p className="text-xl text-foreground leading-relaxed">
              My tiny corner of the internet where I talk about all things healing, heart, and wholeness.
            </p>
            <p className="text-lg font-medium text-foreground">
              Glad you're here.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
