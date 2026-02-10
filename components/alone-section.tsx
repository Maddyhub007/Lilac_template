import Image from 'next/image'
import Link from 'next/link'

export function AloneSection() {
  return (
    <section className="bg-background py-16 md:py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch">
        {/* Left Image */}
        <div className="relative h-96 md:h-full min-h-96 bg-gradient-to-b from-gray-100 to-gray-50 rounded">
          <Image
            src="/images/peaceful_moment.jpg"
            alt="Woman in peaceful moment"
            fill
            className="object-cover"
          />
        </div>

        {/* Right Content */}
        <div className="bg-secondary bg-opacity-20 p-12 md:p-16 flex flex-col justify-center">
          <h2 className="text-4xl md:text-5xl font-normal text-foreground mb-8 leading-tight">
            You don't have to do this all alone.
          </h2>
          <p className="text-lg text-foreground mb-8">
            If you are facing any of these, there's hope:
          </p>

          <ul className="space-y-4 mb-12">
            <li className="flex items-start gap-3">
              <span className="text-primary mt-1">•</span>
              <span className="text-foreground">Persistent feelings of sadness or hopelessness</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-1">•</span>
              <span className="text-foreground">Trouble focusing or making decisions</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-1">•</span>
              <span className="text-foreground">Difficulty maintaining relationships</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-1">•</span>
              <span className="text-foreground">Feeling constantly exhausted or unmotivated</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-1">•</span>
              <span className="text-foreground">A pervasive sense of being overwhelmed</span>
            </li>
          </ul>

          <p className="text-lg text-foreground mb-8">
            With empathy and guidance, we'll work together to navigate the challenges life throws your way.
          </p>

          <Link
            href="#contact"
            className="w-fit px-8 py-3 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
          >
            WORK WITH ME
          </Link>
        </div>
      </div>
    </section>
  )
}
