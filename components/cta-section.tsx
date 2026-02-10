import Link from 'next/link'

export function CTASection() {
  return (
    <section className="bg-primary py-20 md:py-32 px-6 md:px-12 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl md:text-6xl font-normal mb-8 leading-tight">Get started today.</h2>
        <p className="text-xl mb-4">
          Ready to take the first step towards a happier, healthier you?
        </p>
        <p className="text-xl mb-12">
          Contact me to book your first session. I look forward to starting this therapeutic journey with you.
        </p>

        <Link
          href="#contact"
          className="inline-block px-8 py-3 border border-white text-white hover:bg-white hover:text-primary transition-colors"
        >
          GET IN TOUCH
        </Link>
      </div>
    </section>
  )
}
