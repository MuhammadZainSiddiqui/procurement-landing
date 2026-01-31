import { Mail, Phone } from 'lucide-react'

export default function ContactStrip() {
  return (
    <section className="bg-white py-16" aria-label="Contact">
      <div className="mx-auto max-w-7xl px-4">
        <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm md:p-10">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                Ready to improve procurement performance?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Tell us what you&apos;re working on and we&apos;ll respond within one
                business day.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href="mailto:hello@besong.co"
                className="flex items-center justify-between gap-4 rounded-md bg-gray-100 px-4 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
              >
                <span className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-blue-600" aria-hidden="true" />
                  hello@besong.co
                </span>
                <span className="text-blue-600">Email</span>
              </a>
              <a
                href="tel:+15551234567"
                className="flex items-center justify-between gap-4 rounded-md bg-gray-100 px-4 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
              >
                <span className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-blue-600" aria-hidden="true" />
                  +1 (555) 123-4567
                </span>
                <span className="text-blue-600">Call</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
