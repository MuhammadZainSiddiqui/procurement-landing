import ImageBackgroundSection from './ImageBackgroundSection'

export default function Hero() {
  return (
    <section aria-label="Hero">
      <ImageBackgroundSection
        className="isolate bg-slate-900"
        imageSrc="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=2000&q=80"
        overlayClassName="bg-blue-600/60"
      >
        <div className="mx-auto max-w-7xl px-4 py-24 md:py-32">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-white/90">
              Procurement consulting
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Reduce costs. Strengthen supply. Scale performance.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/90 sm:text-lg">
              Besong helps organizations modernize procurement with practical
              strategy, supplier governance, and analytics that translate into
              measurable value.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-md bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Get a Proposal
              </a>
              <a
                href="#expert-procurement"
                className="inline-flex items-center justify-center rounded-md bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/15"
              >
                Explore Services
              </a>
            </div>
          </div>
        </div>
      </ImageBackgroundSection>
    </section>
  )
}
