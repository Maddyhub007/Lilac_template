import { MapPin, Phone } from 'lucide-react'

export function Office() {
  return (
    <section id="office" className="py-20 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="space-y-2 mb-16">
          <h2 className="text-4xl font-bold text-foreground text-balance">
            My Office
          </h2>
          <div className="h-1 w-24 bg-primary rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-foreground">Location & Accessibility</h3>
              <div className="flex gap-3 items-start">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <p className="text-foreground/85">
                  123th Street 45 W<br />
                  Santa Monica, CA 90401
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-foreground">About the Space</h3>
              <p className="text-foreground/85 leading-relaxed">
                My office is a quiet, private space designed to feel calm and grounding. It features natural light, 
                comfortable seating, and an uncluttered environment. Clients often share that the space itself helps 
                them feel more at ease when they arrive.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-foreground">Session Options</h3>
              <ul className="space-y-2 text-foreground/85">
                <li className="flex gap-3">
                  <span className="text-primary">✓</span>
                  <span>In-person therapy at Santa Monica office</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary">✓</span>
                  <span>Secure telehealth sessions for California-based clients</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/images/office1.jpeg"
                alt="Dr. Reynolds' office - main therapy space"
                className="w-full h-64 object-cover rounded-lg shadow-md"
              />
              <img
                src="/images/office2.jpeg"
                alt="Dr. Reynolds' office - comfortable seating area"
                className="w-full h-64 object-cover rounded-lg shadow-md"
              />
            </div>
            <div className="bg-secondary/30 rounded-lg p-6 border border-secondary">
              <p className="text-sm text-foreground/70 leading-relaxed">
                The office environment is carefully designed to promote a sense of safety and comfort. 
                Every detail—from the lighting to the furnishings—is chosen with the therapeutic 
                experience in mind.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
