import type { ComponentType, SVGProps } from 'react'
import { Shield, TrendingUp, Zap } from 'lucide-react'

type Feature = {
  title: string
  description: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

const features: Feature[] = [
  {
    title: 'Cost Reduction',
    description:
      'Uncover savings with category strategies, negotiations, and demand management—without sacrificing quality.',
    icon: TrendingUp,
  },
  {
    title: 'Risk Management',
    description:
      'Build resilience through supplier segmentation, risk sensing, and continuity plans that protect operations.',
    icon: Shield,
  },
  {
    title: 'Operational Efficiency',
    description:
      'Streamline sourcing, contracting, and governance so procurement moves faster with less friction.',
    icon: Zap,
  },
]

export default function FeatureRow() {
  return (
    <section className="bg-white py-16" aria-label="Key benefits">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-lg bg-primary p-8 text-white shadow-sm transition duration-300 hover:scale-[1.02] hover:shadow-lg"
            >
              <feature.icon className="h-10 w-10 text-white" aria-hidden="true" />
              <h3 className="mt-6 text-xl font-bold tracking-tight">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/90">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
