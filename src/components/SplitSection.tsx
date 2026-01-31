import { Check } from 'lucide-react'

type Props = {
  id?: string
  imagePosition: 'left' | 'right'
  bgColor: 'white' | 'secondary'
  title: string
  description: string
  benefits: string[]
  ctaText: string
  imageSrc: string
  imageAlt?: string
}

export default function SplitSection({
  id,
  imagePosition,
  bgColor,
  title,
  description,
  benefits,
  ctaText,
  imageSrc,
  imageAlt = '',
}: Props) {
  const sectionBg = bgColor === 'secondary' ? 'bg-secondary' : 'bg-white'
  const isImageLeft = imagePosition === 'left'

  return (
    <section id={id} className={`${sectionBg} py-16`} aria-label={title}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className={`${isImageLeft ? 'md:order-1' : 'md:order-2'}`}>
            <div className="overflow-hidden rounded-lg shadow-sm">
              <img
                src={imageSrc}
                alt={imageAlt}
                className="h-96 w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className={`${isImageLeft ? 'md:order-2' : 'md:order-1'}`}>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {description}
            </p>

            <ul className="mt-8 space-y-3">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                    <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-relaxed text-slate-700">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {ctaText}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
