import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Brain, Heart, Zap, Users } from 'lucide-react'

export function Services() {
  const services = [
    {
      icon: Brain,
      title: 'Anxiety & Panic Disorder',
      description: 'Evidence-based treatment for anxiety, panic attacks, and generalized worry using CBT and mindfulness techniques.',
    },
    {
      icon: Heart,
      title: 'Trauma Processing',
      description: 'Specialized trauma work including EMDR and somatic approaches to help you feel safe and regulated.',
    },
    {
      icon: Zap,
      title: 'Burnout & Stress',
      description: 'Support for professional burnout, perfectionism, and high internal pressure affecting your well-being.',
    },
    {
      icon: Users,
      title: 'Therapy Modalities',
      description: 'CBT, EMDR, mindfulness-based practices, and body-oriented techniques tailored to your needs.',
    },
  ]

  return (
    <section id="services" className="py-20 md:py-32 bg-secondary/20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="space-y-2 mb-16">
          <h2 className="text-4xl font-bold text-foreground text-balance">
            How I Can Help
          </h2>
          <div className="h-1 w-24 bg-primary rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Card key={service.title} className="border-secondary bg-white hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start gap-4 py-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/75 leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
