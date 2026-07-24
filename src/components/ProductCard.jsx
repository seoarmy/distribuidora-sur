import { Link } from 'react-router-dom'
import WhatsAppIcon from './WhatsAppIcon'
import { buildWhatsappUrl, whatsappMensajeProducto } from '../utils/whatsapp'

export default function ProductCard({ producto }) {
  const href = `/productos/${producto.categoria}/${producto.slug}`

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-black/5 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
      <Link to={href} className="block">
        <div className="relative aspect-square overflow-hidden bg-[var(--color-surface-alt)]">
          <img
            src={producto.imagenes[0]}
            alt={`${producto.nombre} - ${producto.categoriaLabel} al por mayor Temperley`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {producto.destacado && (
            <span className="absolute left-3 top-3 rounded-full bg-[var(--color-secondary)] px-3 py-1 text-xs font-semibold text-white shadow">
              Destacado
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link to={`/productos/${producto.categoria}`} className="w-fit text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)] hover:underline">
          {producto.categoriaLabel}
        </Link>
        <Link to={href}>
          <h3 className="line-clamp-2 font-semibold text-[var(--color-dark)] hover:text-[var(--color-primary)]">
            {producto.nombre}
          </h3>
        </Link>
        <p className="text-sm font-bold text-[var(--color-primary)]">
          {producto.precio ? `$${producto.precio}` : 'Consultar precio'}
        </p>

        <a
          href={buildWhatsappUrl(whatsappMensajeProducto(producto.nombre))}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="btn-whatsapp mt-auto w-full !py-2.5 text-xs whitespace-nowrap sm:text-sm"
        >
          <WhatsAppIcon size={16} className="shrink-0" />
          <span className="hidden sm:inline">Consultar por WhatsApp</span>
          <span className="sm:hidden">Consultar</span>
        </a>
      </div>
    </div>
  )
}
