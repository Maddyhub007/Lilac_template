export function ContactOffice() {
  return (
    <section className="bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Left - Office Info (Primary Color Background) */}
        <div className="bg-primary text-white py-16 md:py-24 px-6 md:px-12 flex items-center">
          <div className="space-y-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-8">
                My Office
              </h2>
              <div className="space-y-2 text-lg">
                <p>123 Example Street</p>
                <p>Minneapolis, MN</p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-light mb-6">
                Hours
              </h3>
              <div className="space-y-2 text-lg">
                <p>Monday – Friday</p>
                <p>10am – 6pm</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right - Map */}
        <div className="relative w-full h-96 md:h-full min-h-96">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2822.5835999149217!2d-93.26884!3d44.9726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x52b332f4e8000001%3A0x1234567890!2sMinneapolis%2C%20MN!5e0!3m2!1sen!2sus!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
