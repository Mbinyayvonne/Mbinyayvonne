import { Button } from '@/components/ui/button'

interface PricingPlan {
  name: string
  price: string
  features: string[]
  highlighted?: boolean
}

interface PricingSectionProps {
  title?: string
  plans?: PricingPlan[]
}

export function PricingSection({
  title = 'Simple Pricing',
  plans = [
    {
      name: 'Starter',
      price: '$9',
      features: ['Feature 1', 'Feature 2'],
    },
    {
      name: 'Pro',
      price: '$29',
      features: ['Feature 1', 'Feature 2', 'Feature 3'],
      highlighted: true,
    },
  ],
}: PricingSectionProps) {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">{title}</h2>
        <p className="text-center text-gray-600 mb-12">
          Choose the plan that works best for you
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`p-8 rounded-lg border-2 transition-all ${
                plan.highlighted
                  ? 'border-blue-500 bg-blue-50 shadow-lg scale-105'
                  : 'border-gray-200'
              }`}
            >
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-3xl font-bold mb-6">{plan.price}/mo</p>
              <ul className="mb-6 space-y-3">
                {plan.features.map((feature, fidx) => (
                  <li key={fidx} className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full">Get Started</Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
