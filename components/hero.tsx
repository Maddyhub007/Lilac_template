import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary/10 to-accent/10 py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance">
              Compassionate Therapy for a Calmer Life
            </h1>
            <p className="text-lg text-foreground/80 leading-relaxed text-balance">
              I'm Dr. Maya Reynolds, a licensed clinical psychologist specializing in anxiety, trauma, and burnout. 
              Together, we'll work toward understanding yourself better and building a more peaceful life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white">
                <a href="/contact">Schedule a Consultation</a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="/about">Learn More</a>
              </Button>
            </div>
          </div>

          <div className="relative h-96 md:h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl" />
            <div className="relative h-full bg-white rounded-3xl shadow-xl overflow-hidden">
              <img
                src="\images\Dr. Maya Reynolds.png"
                alt="Dr. Maya Reynolds"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
