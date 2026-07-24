import { useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import WhatsAppIcon from '../components/WhatsAppIcon'
import SeoHead from '../components/SeoHead'
import Breadcrumbs from '../components/layout/Breadcrumbs'
import ProductCard from '../components/ProductCard'
import StickyMobileCTA from '../components/layout/StickyMobileCTA'
import categorias from '../data/categorias.json'
import productos from '../data/productos.json'
import { buildWhatsappUrl, whatsappMensajeProducto } from '../utils/whatsapp'

export default function ProductDetail() {
  const { categoria: categoriaSlug, slug } = useParams()
  const [imagenActiva, setImagenActiva] = useState(0)
  const [tab, setTab] = useState('descripcion')

  const producto = productos.find((p) => p.slug === slug && p.categoria === categoriaSlug)
  const categoria = categorias.find((c) => c.slug === categoriaSlug)

  if (!producto || !categoria) return <Navigate to="/productos" replace />

  const relacionados = productos
    .filter((p) => p.categoria === categoriaSlug && p.id !== producto.id)
    .slice(0, 4)

  const faqProducto = categoria.faqs.slice(0, 2)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: producto.nombre,
    image: producto.imagenes,
    description: producto.descripcion,
    category: producto.categoriaLabel,
    ...(producto.precio
      ? {
          offers: {
            '@type': 'Offer',
            priceCurrency: 'ARS',
            price: producto.precio,
            availability: 'https://schema.org/InStock',
          },
        }
      : {}),
  }

  return (
    <>
      <SeoHead
        title={`${producto.nombre} — ${producto.categoriaLabel} al por mayor`}
        description={producto.descripcion}
        path={`/productos/${producto.categoria}/${producto.slug}`}
        image={producto.imagenes[0]}
        jsonLd={jsonLd}
      />
      <Breadcrumbs
        items={[
          { label: 'Inicio', href: '/' },
          { label: 'Productos', href: '/productos' },
          { label: categoria.nombre, href: `/productos/${categoria.slug}` },
          { label: producto.nombre },
        ]}
      />

      <section className="section-padding">
        <div className="container-site grid gap-10 lg:grid-cols-2">
          {/* Galería */}
          <div>
            <div className="aspect-square overflow-hidden rounded-xl bg-[var(--color-surface-alt)]">
              <img
                src={producto.imagenes[imagenActiva]}
                alt={`${producto.nombre} - ${producto.categoriaLabel} al por mayor Temperley`}
                className="h-full w-full object-cover"
              />
            </div>
            {producto.imagenes.length > 1 && (
              <div className="mt-4 flex gap-3">
                {producto.imagenes.map((img, i) => (
                  <button
                    key={img}
                    onClick={() => setImagenActiva(i)}
                    className={`h-20 w-20 overflow-hidden rounded-xl ring-2 transition ${
                      imagenActiva === i ? 'ring-[var(--color-primary)]' : 'ring-transparent'
                    }`}
                  >
                    <img src={img} alt={`${producto.nombre} miniatura ${i + 1}`} loading="lazy" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <Link
              to={`/productos/${categoria.slug}`}
              className="inline-block rounded-full bg-[var(--color-accent)]/10 px-3 py-1 text-xs font-semibold text-[var(--color-accent)]"
            >
              {producto.categoriaLabel}
            </Link>
            <h1 className="mt-3 text-3xl font-extrabold text-[var(--color-dark)] sm:text-4xl">{producto.nombre}</h1>
            <p className="mt-4 text-2xl font-bold text-[var(--color-primary)]">
              {producto.precio ? `$${producto.precio}` : 'Consultar precio'}
            </p>
            <p className="mt-4 leading-relaxed text-[var(--color-muted)]">{producto.descripcion}</p>

            <a
              href={buildWhatsappUrl(whatsappMensajeProducto(producto.nombre))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mt-8 w-full text-base sm:w-auto"
            >
              <WhatsAppIcon size={20} /> Consultar por WhatsApp
            </a>

            {/* Tabs */}
            <div className="mt-10">
              <div className="flex gap-6 border-b border-black/10">
                <button
                  onClick={() => setTab('descripcion')}
                  className={`pb-3 text-sm font-semibold ${
                    tab === 'descripcion' ? 'border-b-2 border-[var(--color-primary)] text-[var(--color-primary)]' : 'text-[var(--color-muted)]'
                  }`}
                >
                  Descripción
                </button>
                {faqProducto.length > 0 && (
                  <button
                    onClick={() => setTab('faq')}
                    className={`pb-3 text-sm font-semibold ${
                      tab === 'faq' ? 'border-b-2 border-[var(--color-primary)] text-[var(--color-primary)]' : 'text-[var(--color-muted)]'
                    }`}
                  >
                    Preguntas sobre este producto
                  </button>
                )}
              </div>
              <div className="py-5 text-sm leading-relaxed text-[var(--color-muted)]">
                {tab === 'descripcion' ? (
                  <p>{producto.descripcion}</p>
                ) : (
                  <ul className="space-y-4">
                    {faqProducto.map((f) => (
                      <li key={f.pregunta}>
                        <p className="font-semibold text-[var(--color-dark)]">{f.pregunta}</p>
                        <p>{f.respuesta}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Relacionados */}
      {relacionados.length > 0 && (
        <section className="section-padding bg-[var(--color-surface-alt)]">
          <div className="container-site">
            <h2 className="text-2xl font-bold text-[var(--color-dark)] sm:text-3xl">Productos relacionados</h2>
            <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {relacionados.map((p) => (
                <ProductCard key={p.id} producto={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <StickyMobileCTA mensaje={whatsappMensajeProducto(producto.nombre)} />
    </>
  )
}
