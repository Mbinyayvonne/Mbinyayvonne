interface Feature {
  icon?: string
  title: string
  description: string
}

interface FeaturesSectionProps {
  title?: string
  features?: Feature[]
  columns?: number
}

export function FeaturesSection({
  title = 'Key Features',
  features = [
    { icon: '⚡', title: 'Fast', description: 'Lightning quick performance' },
    { icon: '🔒', title: 'Secure', description: 'Enterprise-grade security' },
    { icon: '📱', title: 'Responsive', description: 'Works on all devices' },
  ],
  columns = 3,
}: FeaturesSectionProps) {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">{title}</h2>
        <p className="text-center text-gray-600 mb-12">
          Everything you need to succeed
        </p>

        <div
          className={`grid grid-cols-1 md:grid-cols-${columns === 2 ? '2' : '3'} gap-8`}
        >
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow"
            >
              {feature.icon && (
                <div className="text-4xl mb-4">{feature.icon}</div>
              )}
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
