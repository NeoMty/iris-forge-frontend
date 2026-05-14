/**
 * Footer Component
 * 
 * Purpose: Clean multi-column archive footer
 * Design: Subtle, low-contrast, organized
 * Usage: Global footer for all pages
 */

import { Container } from '@/components/layout/Container'
import { ArchiveLink } from '@/components/ui/ArchiveLink'
import { Divider } from '@/components/ui/Divider'

const footerSections = [
  {
    title: 'ARCHIVE',
    links: [
      { label: 'Search', href: '/search' },
      { label: 'Categories', href: '/categories' },
      { label: 'Collections', href: '/collections' },
      { label: 'Records', href: '/records' },
      { label: 'Timeline', href: '/timeline' },
    ],
  },
  {
    title: 'DOCUMENTS',
    links: [
      { label: 'Mythic Files', href: '/mythics' },
      { label: 'Prophecies', href: '/prophecies' },
      { label: 'Transcripts', href: '/transcripts' },
      { label: 'Field Reports', href: '/reports' },
      { label: "Leo's Lab", href: '/leos-lab' },
    ],
  },
  {
    title: 'NETWORK',
    links: [
      { label: 'Iris Relay', href: '/network/iris-relay' },
      { label: 'Tesserae Nodes', href: '/network/tesserae' },
      { label: 'Camp Half-Blood Node', href: '/network/chb' },
      { label: 'Camp Jupiter Node', href: '/network/cj' },
    ],
  },
  {
    title: 'HELP',
    links: [
      { label: 'Access Protocols', href: '/help/protocols' },
      { label: 'Safety Warnings', href: '/help/safety' },
      { label: 'Report a Mist Distortion', href: '/help/report' },
      { label: 'Contact Hephaestus Cabin', href: '/help/contact' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="mt-auto border-t border-archive-divider bg-archive-charcoal">
      <Container>
        <div className="py-12">
          {/* Footer Links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            {footerSections.map((section) => (
              <div key={section.title}>
                <h3 className="text-xs font-bold text-text-muted mb-4 tracking-wider">
                  {section.title}
                </h3>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <ArchiveLink 
                        href={link.href}
                        className="text-sm text-text-secondary hover:text-iris-blue no-underline hover:underline"
                      >
                        {link.label}
                      </ArchiveLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <Divider className="mb-8" />

          {/* Footer Bottom */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-disabled">
            <div>
              <p className="mb-1">
                <span className="font-bold text-text-muted">IRIS FORGE</span> — Archive Forge
              </p>
              <p>Hephaestus Cabin Engineering Division</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-mythic-friendly"></div>
              <span>Tesserae Network Connected</span>
            </div>
          </div>

          {/* Leo's Note */}
          <div className="mt-6 text-center">
            <p className="text-xs font-handwritten text-bronze-muted">
              "If you break something, it's not my fault. Probably." — Leo Valdez
            </p>
          </div>
        </div>
      </Container>
    </footer>
  )
}

/**
 * Usage Example:
 * 
 * import { Footer } from '@/components/archive/Footer'
 * 
 * <Footer />
 */
