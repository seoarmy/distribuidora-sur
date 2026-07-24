import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock, AtSign } from 'lucide-react'
import categorias from '../../data/categorias.json'
import negocio from '../../data/negocio.json'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-black/5 bg-[var(--color-dark)] text-white/80">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xl font-extrabold text-white">
            Distribuidora <span className="text-[var(--color-primary-light)]">City</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed">{negocio.descripcionCorta}</p>
          {negocio.redes?.instagram && (
            <a
              href={negocio.redes.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm hover:text-white"
            >
              <AtSign size={16} /> Seguinos en Instagram
            </a>
          )}
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Categorías</p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/productos" className="hover:text-white">
                Catálogo completo
              </Link>
            </li>
            {categorias.map((cat) => (
              <li key={cat.slug}>
                <Link to={`/productos/${cat.slug}`} className="hover:text-white">
                  {cat.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Empresa</p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/nosotros" className="hover:text-white">
                Quiénes somos
              </Link>
            </li>
            <li>
              <Link to="/faqs" className="hover:text-white">
                Preguntas frecuentes
              </Link>
            </li>
            <li>
              <Link to="/contacto" className="hover:text-white">
                Contacto
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Contacto</p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0" />
              <span>
                {negocio.direccion.calle}, {negocio.direccion.localidad}, {negocio.direccion.provincia}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0" />
              <span>{negocio.telefono}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="shrink-0" />
              <span>{negocio.email}</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock size={16} className="mt-0.5 shrink-0" />
              <span>
                {negocio.horario.map((h) => (
                  <span key={h.dias} className="block">
                    {h.dias}: {h.horas}
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4">
        <p className="container-site text-center text-xs text-white/50">
          © {year} Distribuidora City — Temperley, Buenos Aires. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
