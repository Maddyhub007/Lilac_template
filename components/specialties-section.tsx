import Image from 'next/image'

const specialties = [
  {
    title: 'Self-Esteem',
    description:
      'Building a strong sense of self-worth is key to living a fulfilled life. Let\'s work together to bolster your self-esteem.',
    image: '/images/self_esteem.jpg',
  },
  {
    title: 'Relationships',
    description:
      'Navigating relationships can be complex. I\'m here to guide you through these complexities to help you form healthier connections.',
    image: '/images/relations.jpg',
  },
  {
    title: 'Burnout',
    description:
      'Feeling overwhelmed by your career is more common than you think. Together, we\'ll identify strategies to manage and prevent burnout.',
    image: '/images/burnout.jpg',
  },
]

export function SpecialtiesSection() {
  return (
    <section className="bg-background py-16 md:py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-normal text-foreground text-center mb-16">
          My Specialties
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specialties.map((specialty, idx) => (
            <div key={idx} className="border border-foreground p-8 flex flex-col">
              <h3 className="text-2xl font-normal text-foreground mb-4">{specialty.title}</h3>
              <p className="text-foreground mb-8 leading-relaxed flex-grow">{specialty.description}</p>

              <div className="relative w-40 h-40 mx-auto rounded-full overflow-hidden mb-4">
                <Image
                  src={specialty.image || "/placeholder.svg"}
                  alt={specialty.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
