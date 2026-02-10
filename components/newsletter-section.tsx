'use client'

import React from "react"

import { useState } from 'react'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the email to your backend
    console.log('Email submitted:', email)
    setSubmitted(true)
    setEmail('')
    
    // Reset success message after 3 seconds
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="bg-primary text-white py-20 md:py-28 px-6 md:px-12">
      <div className="max-w-2xl mx-auto">
        <div className="border-2 border-white p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-normal mb-4">
            Subscribe
          </h2>
          <p className="text-white/80 mb-8 text-base">
            Sign up with your email address to receive news and updates.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="px-4 py-2 bg-white text-foreground placeholder-gray-400 focus:outline-none flex-1 sm:flex-none"
              />
              <button
                type="submit"
                className="px-6 py-2 bg-white text-primary font-medium hover:bg-gray-100 transition-colors"
              >
                SEND
              </button>
            </div>
          </form>

          {submitted && (
            <p className="text-white/70 text-sm mt-6">
              Thank you for subscribing!
            </p>
          )}

          <p className="text-white/60 text-xs mt-6">
            We respect your privacy
          </p>
        </div>
      </div>
    </section>
  )
}
