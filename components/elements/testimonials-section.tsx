interface Testimonial {
  name: string
  role: string
  text: string
  image?: string
}

interface TestimonialsSectionProps {
  title?: string
  testimonials?: Testimonial[]
}

export function TestimonialsSection({
  title = 'What Our Clients Say',
  testimonials = [
    {
      name: 'John Doe',
      role: 'CEO, Company',
      text: 'This is an amazing product!',
    },
  ],
}: TestimonialsSectionProps) {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">{title}</h2>
        <p className="text-center text-gray-600 mb-12">
          See what our satisfied clients have to say
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="p-6 rounded-lg bg-white border border-gray-200"
            >
              <p className="text-gray-700 mb-4">{`"${testimonial.text}"`}</p>
              <div className="flex items-center gap-4">
                {testimonial.image && (
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full"
                  />
                )}
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
