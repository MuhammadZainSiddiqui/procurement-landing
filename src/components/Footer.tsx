import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react'

type FooterColumn = {
  title: string
  links: { label: string; href: string }[]
}

const columns: FooterColumn[] = [
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Team', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Blog', href: '#' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Consulting', href: '#expert-procurement' },
      { label: 'Analytics', href: '#our-approach' },
      { label: 'Training', href: '#' },
      { label: 'Support', href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Case Studies', href: '#insights' },
      { label: 'Guides', href: '#' },
      { label: 'Webinars', href: '#' },
      { label: 'FAQ', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
      { label: 'Compliance', href: '#' },
      { label: 'Cookies', href: '#' },
    ],
  },
]

const socialLinks = [
  { label: 'LinkedIn', href: '#', Icon: Linkedin },
  { label: 'Twitter', href: '#', Icon: Twitter },
  { label: 'Facebook', href: '#', Icon: Facebook },
  { label: 'Instagram', href: '#', Icon: Instagram },
]

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#001A4D] py-16" aria-label="Footer">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-bold tracking-wide text-white">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-300 transition-colors hover:text-white hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-1">
            <h3 className="text-sm font-bold tracking-wide text-white">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <span className="font-semibold text-white">Email:</span>{' '}
                <a className="hover:underline" href="mailto:hello@besong.co">
                  hello@besong.co
                </a>
              </li>
              <li>
                <span className="font-semibold text-white">Phone:</span>{' '}
                <a className="hover:underline" href="tel:+15551234567">
                  +1 (555) 123-4567
                </a>
              </li>
              <li>
                <span className="font-semibold text-white">Address:</span> 100
                Market Street, Suite 200
              </li>
              <li>
                <span className="font-semibold text-white">Hours:</span> Mon–Fri,
                9am–6pm
              </li>
            </ul>

            <div className="mt-8">
              <h4 className="text-sm font-bold tracking-wide text-white">
                Newsletter
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Monthly insights on sourcing, supplier risk, and procurement
                performance.
              </p>
              <form
                className="mt-4 flex flex-col gap-2 sm:flex-row"
                onSubmit={(e) => e.preventDefault()}
              >
                <label className="sr-only" htmlFor="newsletter-email">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Email address"
                  className="flex-1 rounded-md border border-white/10 bg-white/10 px-4 py-2 text-sm text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-orange-600"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-md bg-orange-600 px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-orange-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} Besong Procurement Consulting. All rights
            reserved.
          </p>

          <div className="flex items-center gap-4">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="rounded-md p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
