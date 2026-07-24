import { useMemo, useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'
import SeoHead from '../components/SeoHead'
import Breadcrumbs from '../components/layout/Breadcrumbs'
import ProductCard from '../components/ProductCard'
import FaqAccordion from '../components/FaqAccordion'
import StickyMobileCTA from '../components/layout/StickyMobileCTA'
import FinalCta from '../components/FinalCta'
import categorias from '../data/categorias.json'
import productos from '../data/productos.json'
import { buildWhatsappUrl, whatsappMensajeCategoria } from '../utils/whatsapp'

export default function CategoryLandingPage() {
  const { categoria: slug } = useParams()
  const [busqueda, setBusqueda] = useState('')

  const categoria = categorias.find((c) => c.slug === slug)
  const productosCategoria = useMemo(() => productos.filter((p) => p.categoria === slug), [slug])

  const filtrados = useMemo(() => {
    if (!busqueda) return productosCategoria
    return productosCategoria.filter((p) => p.nombre.toLowerCase().includes(busqueda.toLowerCase()))
  }, [productosCategoria, busqueda])

  if (!categoria) return <Navigate to="/productos" replace />

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: categoria.faqs.map((f) => ({
      '@type': 'Question',
      name: f.pregunta,
      acceptedAnswer: { '@type': 'Answer', text: f.respuesta },
    })),
  }

  return (
    <>
      <SeoHead
        title={`${categoria.nombre} al por mayor en Temperley`}
        description={categoria.heroCopy}
        path={`/productos/${categoria.slug}`}
        jsonLd={faqJsonLd}
      />
      <Breadcrumbs
        items={[{ label: 'Inicio', href: '/' }, { label: 'Productos', href: '/productos' }, { label: categoria.nombre }]}
      />

      {/* Hero de categoría */}
      <section className="bg-[var(--color-surface-alt)]">
        <div className="container-site grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2">
          <div>
            <h1 className="text-3xl font-extrabold text-[var(--color-dark)] sm:text-4xl lg:text-5xl">{categoria.nombre}</h1>
            <p className="mt-4 text-lg text-[var(--color-muted)]">{categoria.heroCopy}</p>
            <a
              href={buildWhatsappUrl(whatsappMensajeCategoria(categoria.nombre))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mt-6"
            >
              <WhatsAppIcon size={20} /> Consultar por WhatsApp
            </a>
          </div>
          <img
            src={`https://placehold.co/800x600/f97316/ffffff?text=${encodeURIComponent(categoria.nombre)}&font=poppins`}
            alt={`${categoria.nombre} al por mayor en Temperley, Buenos Aires`}
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
          />
        </div>
      </section>

      {/* Texto único SEO */}
      <section className="section-padding">
        <div className="container-site max-w-3xl">
          {categoria.descripcionSeo.map((parrafo, i) => (
            <p key={i} className="mb-4 leading-relaxed text-[var(--color-muted)]">
              {parrafo}
            </p>
          ))}
        </div>
      </section>

      {/* Buscador + grilla */}
      <section className="pb-14">
        <div className="container-site">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-2xl font-bold text-[var(--color-dark)]">Productos de {categoria.nombre.toLowerCase()}</h2>
            <div className="relative w-full sm:w-72">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)]" />
              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder={`Buscar en ${categoria.nombre.toLowerCase()}...`}
                className="w-full rounded-full border border-black/10 py-2.5 pl-10 pr-4 text-sm focus:border-[var(--color-primary)] focus:outline-none"
              />
            </div>
          </div>

          {filtrados.length === 0 ? (
            <div className="mt-8 rounded-xl border border-dashed border-black/15 p-14 text-center">
              <p className="text-lg font-semibold text-[var(--color-dark)]">No encontramos productos con esa búsqueda</p>
              <p className="mt-2 text-sm text-[var(--color-muted)]">Consultanos por WhatsApp, seguro tenemos lo que buscás.</p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 xl:grid-cols-4">
              {filtrados.map((p) => (
                <ProductCard key={p.id} producto={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FAQs de categoría */}
      <section className="section-padding bg-[var(--color-surface-alt)]">
        <div className="container-site max-w-3xl">
          <h2 className="text-center text-2xl font-bold text-[var(--color-dark)] sm:text-3xl">
            Preguntas frecuentes sobre {categoria.nombre.toLowerCase()}
          </h2>
          <div className="mt-8">
            <FaqAccordion items={categoria.faqs} />
          </div>
        </div>
      </section>

      {/* CTA final */}
      <FinalCta
        title="¿No encontrás lo que buscás?"
        description="Consultanos por WhatsApp, seguramente lo tenemos o lo podemos conseguir."
        mensaje={whatsappMensajeCategoria(categoria.nombre)}
      />

      <StickyMobileCTA mensaje={whatsappMensajeCategoria(categoria.nombre)} />
    </>
  )
}
