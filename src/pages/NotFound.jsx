import { Link } from 'react-router-dom'
import SeoHead from '../components/SeoHead'

export default function NotFound() {
  return (
    <>
      <SeoHead title="Página no encontrada" description="La página que buscás no existe." path="/404" />
      <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
        <p className="text-6xl font-extrabold text-[var(--color-primary)]">404</p>
        <h1 className="text-2xl font-bold text-[var(--color-dark)]">Página no encontrada</h1>
        <p className="max-w-md text-[var(--color-muted)]">La página que buscás no existe o fue movida. Volvé al catálogo para seguir explorando.</p>
        <Link to="/productos" className="btn-primary">
          Ver catálogo
        </Link>
      </section>
    </>
  )
}
