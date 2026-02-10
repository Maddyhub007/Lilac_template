import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      {/* CTA Section */}
      <div className="bg-primary text-white py-20 md:py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div>
              <h3 className="text-2xl font-normal mb-4">Lilac Template</h3>
              <p>123 Example Road</p>
              <p>Minneapolis, MN</p>
              <p className="mt-4">
                <a href="mailto:email@example.com" className="hover:underline">
                  email@example.com
                </a>
              </p>
              <p>
                <a href="tel:5555555555" className="hover:underline">
                  (555) 555-5555
                </a>
              </p>
            </div>

            <div>
              <h4 className="text-lg font-normal mb-4">Hours</h4>
              <p>Monday – Friday</p>
              <p>10am – 6pm</p>
            </div>

            <div>
              <h4 className="text-lg font-normal mb-4">Find</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="hover:underline">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="#contact" className="hover:underline">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:underline">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="bg-background py-8 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-6 text-sm text-foreground mb-8">
            <Link href="/privacy" className="hover:underline">
              Privacy & Cookies Policy
            </Link>
            <Link href="/estimate" className="hover:underline">
              Good Faith Estimate
            </Link>
            <Link href="/terms" className="hover:underline">
              Website Terms & Conditions
            </Link>
            <Link href="/disclaimer" className="hover:underline">
              Disclaimer
            </Link>
          </div>

          <div className="text-center text-sm text-foreground border-t border-border pt-6 space-y-2">
            <p>
              Website Template Credits:{' '}
              <Link href="https://www.gobloomcreative.com" className="hover:underline" target="_blank">
                Go Bloom Creative
              </Link>
            </p>
            <p>All Rights Reserved © 2026 Your Business Name Here, LLC.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
