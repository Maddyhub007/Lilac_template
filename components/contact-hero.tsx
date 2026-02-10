import Image from 'next/image'

export function ContactHero() {
  return (
    <section className="bg-accent py-16 md:py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 order-2 md:order-1">
            <h1 className="text-5xl md:text-6xl font-light text-foreground">
              Let's Connect
            </h1>
            
            <div className="space-y-6">
              <p className="text-lg text-foreground">
                Starting therapy is courageous.
              </p>
              <p className="text-lg text-foreground">
                Get in touch for questions, or to book a free 15-minute consultation.
              </p>
            </div>

            {/* Flower Images */}
            <div className="flex gap-6 pt-8">
              <div className="w-40 h-40 relative rounded-full overflow-hidden border-4 border-white">
                <Image
                  src="/images/purple_flowers.jpg"
                  alt="Purple flowers"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="w-32 h-32 relative rounded-full overflow-hidden border-4 border-white mt-8">
                <Image
                  src="/images/white_flowers.jpg"
                  alt="White flowers"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right HIPAA Note */}
          <div className="order-1 md:order-2">
            <div className="bg-foreground text-white p-8 md:p-12 min-h-48">
              <p className="text-sm leading-relaxed">
                <strong>PLEASE NOTE:</strong> If you opt to use a "Form Block" on your contact page this is not HIPAA-compliant. Squarespace stores data that is input into forms in the Marketing tab under Profiles. Instead, you can embed a HIPAA-compliant form, a link to your client portal, or simply put your email address.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
