'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const backgroundItems = [
  {
    title: 'Education',
    content: 'Doctor of Psychology (PsyD) from a APA-accredited program',
  },
  {
    title: 'Licensure',
    content: 'Licensed Clinical Psychologist (LCP) in Minnesota, specializing in evidence-based therapy',
  },
  {
    title: 'Certifications',
    content: 'Certified in Cognitive Behavioral Therapy (CBT), EMDR, and mindfulness-based interventions',
  },
]

export function BackgroundSection() {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null)

  return (
    <section className="bg-background py-16 md:py-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-normal text-foreground text-center mb-12">
          My Professional Background
        </h2>

        <div className="space-y-0 border-t border-foreground">
          {backgroundItems.map((item, idx) => (
            <div key={idx} className="border-b border-foreground">
              <button
                onClick={() => setExpandedIdx(expandedIdx === idx ? null : idx)}
                className="w-full flex items-center justify-between py-6 text-left hover:opacity-70 transition-opacity"
              >
                <h3 className="text-2xl font-normal text-foreground">{item.title}</h3>
                <div className="ml-4 flex-shrink-0">
                  {expandedIdx === idx ? (
                    <Minus size={24} className="text-foreground" />
                  ) : (
                    <Plus size={24} className="text-foreground" />
                  )}
                </div>
              </button>

              {expandedIdx === idx && (
                <div className="pb-6">
                  <p className="text-lg text-foreground leading-relaxed">{item.content}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
