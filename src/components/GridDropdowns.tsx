import { useMemo, useState } from 'react'
import { ChevronDown } from 'lucide-react'

export type GridDropdownItem = {
  id: string
  label: string
  description: string
}

type Props = {
  id?: string
  title: string
  description: string
  items: GridDropdownItem[]
}

export default function GridDropdowns({ id, title, description, items }: Props) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const expandedSet = useMemo(() => new Set([expandedId].filter(Boolean)), [expandedId])

  return (
    <section id={id} className="bg-white py-16" aria-label={title}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {description}
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {items.map((item) => {
            const isExpanded = expandedSet.has(item.id)

            return (
              <div key={item.id} className="rounded-lg border border-gray-200 bg-white">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 p-4 text-left transition-colors hover:bg-gray-50"
                  onClick={() =>
                    setExpandedId((current) => (current === item.id ? null : item.id))
                  }
                  aria-expanded={isExpanded}
                >
                  <span className="font-semibold tracking-tight text-slate-900">
                    {item.label}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-600 transition-transform duration-300 ${
                      isExpanded ? 'rotate-180' : 'rotate-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  className={`grid overflow-hidden px-4 transition-[grid-template-rows] duration-300 ease-in-out ${
                    isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="min-h-0">
                    <p className="pb-4 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
