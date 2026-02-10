'use client'

import React from "react"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Mail, Phone } from 'lucide-react'

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you'd send this to a backend service
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', phone: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="py-20 md:py-32 bg-secondary/20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="space-y-2 mb-16">
          <h2 className="text-4xl font-bold text-foreground text-balance">
            Get in Touch
          </h2>
          <div className="h-1 w-24 bg-primary rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card className="border-secondary bg-white">
            <CardContent className="pt-6 flex flex-col items-center text-center space-y-3">
              <Mail className="w-8 h-8 text-primary" />
              <h3 className="font-semibold text-foreground">Email</h3>
              <a href="mailto:maya@example.com" className="text-foreground/75 hover:text-primary transition-colors break-all">
                contact@mayareynolds.com
              </a>
            </CardContent>
          </Card>

          <Card className="border-secondary bg-white">
            <CardContent className="pt-6 flex flex-col items-center text-center space-y-3">
              <Phone className="w-8 h-8 text-primary" />
              <h3 className="font-semibold text-foreground">Phone</h3>
              <a href="tel:+13105551234" className="text-foreground/75 hover:text-primary transition-colors">
                (310) 555-1234
              </a>
            </CardContent>
          </Card>

          <Card className="border-secondary bg-white">
            <CardContent className="pt-6 flex flex-col items-center text-center space-y-3">
              <div className="w-8 h-8 text-primary" />
              <h3 className="font-semibold text-foreground">Location</h3>
              <p className="text-foreground/75 text-sm">
                Santa Monica, CA<br />
                In-person & Telehealth
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-secondary bg-white">
          <CardContent className="pt-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-medium text-foreground">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-medium text-foreground">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="block text-sm font-medium text-foreground">
                  Phone (optional)
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="(310) 555-1234"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-medium text-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Tell me a bit about what brings you in..."
                />
              </div>

              <div>
                {submitted && (
                  <div className="mb-4 p-4 bg-primary/10 text-primary rounded-lg text-sm font-medium">
                    Thank you for reaching out! I'll be in touch soon.
                  </div>
                )}
                <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-white">
                  Send Message
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
