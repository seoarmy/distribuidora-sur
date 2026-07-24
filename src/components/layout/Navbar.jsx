import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import WhatsAppIcon from '../WhatsAppIcon'
import categorias from '../../data/categorias.json'
import { buildWhatsappUrl, whatsappMensajeGeneral } from '../../utils/whatsapp'

const links = [
  { label: 'Inicio', href: '/' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contacto', href: '/contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled ? 'bg-white/95 shadow-md backdrop-blur' : 'bg-white/70 backdrop-blur'
      }`}
    >
      <div className="container-site flex h-16 items-center justify-between sm:h-20">
        <Link to="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight sm:text-2xl">
          <span className="rounded-xl bg-[var(--color-primary)] px-2 py-1 text-white">DC</span>
          <span>
            Distribuidora <span className="text-[var(--color-primary)]">City</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          <NavLink to="/" end className={({ isActive }) => navClass(isActive)}>
            Inicio
          </NavLink>

          <div
            className="group relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm font-medium text-[var(--color-dark)] hover:text-[var(--color-primary)]">
              Productos <ChevronDown size={16} />
            </button>
            {productsOpen && (
              <div className="absolute left-0 top-full w-64 rounded-xl border border-black/5 bg-white p-2 shadow-xl">
                <Link
                  to="/productos"
                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-[var(--color-primary)] hover:bg-[var(--color-surface-alt)]"
                >
                  Ver catálogo completo
                </Link>
                <div className="my-1 border-t border-black/5" />
                {categorias.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/productos/${cat.slug}`}
                    className="block rounded-lg px-3 py-2 text-sm text-[var(--color-dark)] hover:bg-[var(--color-surface-alt)]"
                  >
                    {cat.nombre}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {links.slice(1).map((l) => (
            <NavLink key={l.href} to={l.href} className={({ isActive }) => navClass(isActive)}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={buildWhatsappUrl(whatsappMensajeGeneral())}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp hidden sm:inline-flex"
          >
            <WhatsAppIcon size={18} />
            Consultar por WhatsApp
          </a>
          <button
            className="rounded-lg p-2 text-[var(--color-dark)] lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Abrir menú"
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-black/5 bg-white lg:hidden">
          <div className="container-site flex flex-col gap-1 py-4">
            <Link to="/" className="rounded-lg px-3 py-2 text-sm font-medium" onClick={() => setMobileOpen(false)}>
              Inicio
            </Link>
            <p className="mt-2 px-3 text-xs font-semibold uppercase tracking-wide text-[var(--color-muted)]">Productos</p>
            <Link
              to="/productos"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-[var(--color-primary)]"
              onClick={() => setMobileOpen(false)}
            >
              Ver catálogo completo
            </Link>
            {categorias.map((cat) => (
              <Link
                key={cat.slug}
                to={`/productos/${cat.slug}`}
                className="rounded-lg px-3 py-2 text-sm"
                onClick={() => setMobileOpen(false)}
              >
                {cat.nombre}
              </Link>
            ))}
            <div className="my-2 border-t border-black/5" />
            {links.slice(1).map((l) => (
              <Link key={l.href} to={l.href} className="rounded-lg px-3 py-2 text-sm font-medium" onClick={() => setMobileOpen(false)}>
                {l.label}
              </Link>
            ))}
            <a
              href={buildWhatsappUrl(whatsappMensajeGeneral())}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mt-3 sm:hidden"
            >
              <WhatsAppIcon size={18} />
              Consultar por WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

function navClass(isActive) {
  return `text-sm font-medium hover:text-[var(--color-primary)] ${
    isActive ? 'text-[var(--color-primary)]' : 'text-[var(--color-dark)]'
  }`
}
