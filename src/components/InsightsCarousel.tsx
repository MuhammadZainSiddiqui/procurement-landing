import { ArrowRight } from 'lucide-react'

type Insight = {
  title: string
  description: string
  imageSrc: string
}

const insights: Insight[] = [
  {
    title: 'Category strategy that delivered fast savings',
    description:
      'A focused sourcing wave reduced direct spend while improving supplier performance and lead times.',
    imageSrc:
      'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Contracting playbook for higher compliance',
    description:
      'Standard templates and approvals improved cycle time and reduced maverick spend across the business.',
    imageSrc:
      'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Supplier risk program for continuity',
    description:
      'A risk-sensing framework prioritized critical suppliers and strengthened contingency planning.',
    imageSrc:
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Analytics to turn spend into action',
    description:
      'Dashboards uncovered leakage and opportunities—driving better decisions for category owners.',
    imageSrc:
      'https://images.unsplash.com/photo-1454165205744-3b78555e5572?auto=format&fit=crop&w=1600&q=80',
  },
]

export default function InsightsCarousel() {
  return (
    <section id="insights" className="bg-white py-16" aria-label="Insights">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          Insights & Case Studies
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
          Practical examples of how procurement leaders create value through
          stronger strategy, governance, and supplier management.
        </p>

        <div className="mt-10">
          <div className="flex gap-6 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:overflow-visible">
            {insights.map((insight) => (
              <article
                key={insight.title}
                className="min-w-[280px] flex-1 overflow-hidden rounded-lg bg-white shadow-sm transition-shadow duration-300 hover:shadow-md md:min-w-0"
              >
                <div className="border-t-4 border-orange-600">
                  <img
                    src={insight.imageSrc}
                    alt={insight.title}
                    className="aspect-video w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold tracking-tight text-slate-900">
                    {insight.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {insight.description}
                  </p>
                  <a
                    href="#"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange-600 transition-colors hover:text-orange-700"
                  >
                    Learn More <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
