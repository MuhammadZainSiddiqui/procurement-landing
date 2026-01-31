import ImageBackgroundSection from './ImageBackgroundSection'

type Industry = {
  name: string
  imageSrc: string
}

const industries: Industry[] = [
  {
    name: 'Agriculture',
    imageSrc:
      'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Oil & Gas',
    imageSrc:
      'https://images.unsplash.com/photo-1627481212598-86a7a0e2d657?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Healthcare',
    imageSrc:
      'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Manufacturing',
    imageSrc:
      'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Retail',
    imageSrc:
      'https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Technology',
    imageSrc:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
  },
]

export default function IndustryTiles() {
  return (
    <section id="industries" className="bg-white py-16" aria-label="Industries">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          Industries We Support
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
          Procurement challenges vary by sector. Our experience spans regulated,
          asset-intensive, and fast-moving industries.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {industries.map((industry) => (
            <ImageBackgroundSection
              key={industry.name}
              imageSrc={industry.imageSrc}
              imageClassName="transition duration-300 group-hover:brightness-110"
              overlayClassName="bg-black/40 transition duration-300 group-hover:bg-black/30"
              className="group aspect-square rounded-lg shadow-sm transition duration-300 hover:scale-[1.03]"
            >
              <div className="flex h-full w-full items-center justify-center p-2">
                <span className="text-center text-sm font-bold tracking-tight text-white">
                  {industry.name}
                </span>
              </div>
            </ImageBackgroundSection>
          ))}
        </div>
      </div>
    </section>
  )
}
