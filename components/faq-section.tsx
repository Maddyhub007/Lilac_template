'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    question: 'Do you take insurance?',
    answer:
      'Yes, I accept most major insurance plans. Please contact me for specific details about your coverage.',
  },
  {
    question: 'What are your rates?',
    answer:
      'My rates vary depending on whether you use insurance or pay out-of-pocket. Contact me for a consultation to discuss pricing.',
  },
  {
    question: 'Do you have any openings?',
    answer:
      'I maintain a limited caseload to ensure quality care. Please reach out to discuss availability.',
  },
]

export function FAQSection() {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null)

  return (
    <section className="bg-background py-16 md:py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left Image */}
        <div className="flex justify-center md:justify-start">
          <div className="relative w-64 h-80 md:w-72 md:h-96 rounded-full overflow-hidden bg-gradient-to-b from-gray-100 to-gray-50">
            <Image
              src="/images/home_flowers.jpg"
              alt="Dried flowers"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Right FAQs */}
        <div>
          <h2 className="text-5xl md:text-6xl font-normal text-foreground mb-12">FAQs</h2>

          <div className="space-y-0 border-t border-foreground">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border-b border-foreground">
                <button
                  onClick={() => setExpandedIdx(expandedIdx === idx ? null : idx)}
                  className="w-full flex items-center justify-between py-6 text-left hover:opacity-70 transition-opacity"
                >
                  <h3 className="text-2xl font-normal text-foreground">{faq.question}</h3>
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
                    <p className="text-lg text-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
