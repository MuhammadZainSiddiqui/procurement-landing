import FeatureRow from '../components/FeatureRow'
import Footer from '../components/Footer'
import GridDropdowns from '../components/GridDropdowns'
import Header from '../components/Header'
import Hero from '../components/Hero'
import IndustryTiles from '../components/IndustryTiles'
import InsightsCarousel from '../components/InsightsCarousel'
import SplitSection from '../components/SplitSection'

const consultingItems = [
  {
    id: 'transformation',
    label: 'Procurement Transformation',
    description:
      'Modernize procurement strategy, governance, and tooling to unlock measurable value across categories and regions.',
  },
  {
    id: 'assessment',
    label: 'Opportunity Assessment',
    description:
      'Rapid diagnostics to identify savings, process gaps, and quick wins—prioritized by impact and feasibility.',
  },
  {
    id: 'cost',
    label: 'Strategic Cost Management',
    description:
      'Category-led cost reduction programs grounded in should-cost modeling, negotiations, and demand management.',
  },
  {
    id: 'end-to-end',
    label: 'End-to-End Solutions',
    description:
      'From sourcing to contract management to supplier performance—build a procurement engine that scales.',
  },
  {
    id: 'risk',
    label: 'Supply Risk Management',
    description:
      'Strengthen continuity with supplier segmentation, risk signals, contingency planning, and resilience playbooks.',
  },
]

const approachItems = [
  {
    id: 'resource-map',
    label: 'Resource Map',
    description:
      'Align people, processes, and systems to the highest-value activities—then build a plan to close capability gaps.',
  },
  {
    id: 'supplier-lifecycle',
    label: 'Supplier Lifecycle Management',
    description:
      'Standardize onboarding, scorecards, and performance reviews to improve outcomes and reduce compliance risk.',
  },
  {
    id: 'operating-model',
    label: 'Procurement Operating Model',
    description:
      'Clarify roles and decision rights to drive speed, governance, and accountability across the organization.',
  },
  {
    id: 'contract-lifecycle',
    label: 'Contract Lifecycle Management',
    description:
      'Create repeatable contracting workflows that improve cycle time, reduce leakage, and ensure audit readiness.',
  },
  {
    id: 'analytics',
    label: 'Procurement Analytics',
    description:
      'Build dashboards and insight layers that highlight spend, performance, and risk—so leaders can act faster.',
  },
  {
    id: 'innovation',
    label: 'Procurement Innovation',
    description:
      'Evaluate new tools, AI use-cases, and supplier-led innovation to keep procurement ahead of the market.',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <FeatureRow />

        <GridDropdowns
          id="expert-procurement"
          title="Expert Procurement Consulting"
          description="Practical, execution-oriented support to help you reduce cost, manage risk, and build a procurement function that performs."
          items={consultingItems}
        />

        <SplitSection
          id="value-delivery"
          imagePosition="right"
          bgColor="white"
          title="Deliver measurable savings—without compromising resilience"
          description="We help procurement leaders drive sustainable cost reduction, stronger supplier relationships, and faster cycle times through proven playbooks and modern tooling."
          benefits={[
            'Category strategies that deliver near-term wins and long-term performance',
            'Supplier segmentation and governance that improves reliability',
            'Contracting standards that reduce leakage and accelerate approvals',
            'Analytics that turn spend data into clear action',
          ]}
          ctaText="Schedule a Consultation"
          imageSrc="https://images.unsplash.com/photo-1565803974275-dccd2f933cbb?auto=format&fit=crop&w=1600&q=80"
          imageAlt="Warehouse and procurement operations"
        />

        <GridDropdowns
          id="our-approach"
          title="Our Approach"
          description="A structured delivery model that blends strategic insight with hands-on execution—so teams can adopt, sustain, and scale results."
          items={approachItems}
        />

        <SplitSection
          id="operating-model"
          imagePosition="left"
          bgColor="secondary"
          title="Build a procurement operating model your teams will actually use"
          description="From policy to process to performance management, we help you simplify procurement and embed ways of working that drive compliance and speed."
          benefits={[
            'Clear decision rights and governance for faster, better outcomes',
            'Standardized workflows that improve stakeholder experience',
            'Performance management aligned to enterprise priorities',
            'Tool enablement that supports adoption and usability',
          ]}
          ctaText="Explore Our Services"
          imageSrc="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=80"
          imageAlt="Professional office collaboration"
        />

        <InsightsCarousel />
        
        <IndustryTiles />
        <ContactStrip />
      </main>
      <Footer />
    </div>
  )
}
