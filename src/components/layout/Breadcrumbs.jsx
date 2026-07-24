import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Helmet } from 'react-helmet-async'

export default function Breadcrumbs({ items }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      item: item.href ? `https://www.distribuidoracity.com.ar${item.href}` : undefined,
    })),
  }

  return (
    <nav aria-label="Breadcrumb" className="border-b border-black/5 bg-[var(--color-surface-alt)]">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <ol className="container-site flex flex-wrap items-center gap-1 py-3 text-sm text-[var(--color-muted)]">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight size={14} className="text-[var(--color-muted)]" />}
            {item.href ? (
              <Link to={item.href} className="hover:text-[var(--color-primary)]">
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-[var(--color-dark)]">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
