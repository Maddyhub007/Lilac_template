import Image from 'next/image'
import Link from 'next/link'

export function IntroSection() {
  return (
    <section className="bg-background py-16 md:py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Image */}
        <div className="flex justify-center">
          <div className="relative w-64 h-80 md:w-80 md:h-96 rounded-full overflow-hidden bg-gradient-to-b from-blue-100 to-blue-50">
            <Image
              src="/images/women_hiding_flower.jpg"
              alt="Dr. Maya with flowers"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Right Content */}
        <div>
          <h2 className="text-5xl md:text-6xl font-normal text-foreground mb-6 leading-tight">
            Hi, I'm Lilac.
          </h2>
          <p className="text-lg text-foreground mb-6 leading-relaxed">
            I'm committed to providing a safe and supportive environment where we can explore your thoughts, feelings, and behaviors. With empathy and guidance, we'll work together to navigate the challenges life throws your way.
          </p>
          <Link
            href="#contact"
            className="w-fit px-8 py-3 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors inline-block"
          >
            LET'S CHAT
          </Link>
        </div>
      </div>
    </section>
  )
}
