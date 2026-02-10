const productLinks = [
  { label: 'Features', href: '#features' },
  { label: 'FAQs', href: '#faqs' },
]

const legalLinks = [
  { label: 'Terms of Service', href: '#' },
  { label: 'Privacy Policy', href: '#' },
]

const connectLinks = [
  { label: 'Twitter/X', href: '#' },
  { label: 'Email', href: '#' },
]

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="font-semibold text-cornsilk mb-4">{title}</h3>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-cornsilk/70 hover:text-light-caramel transition-colors duration-200"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="bg-black-forest text-cornsilk py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          <FooterColumn title="Product" links={productLinks} />
          <FooterColumn title="Legal" links={legalLinks} />
          <FooterColumn title="Connect" links={connectLinks} />
        </div>
        <div className="border-t border-cornsilk/20 pt-6 text-center text-cornsilk/50 text-sm">
          &copy; 2026 shadowingWebApp. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
